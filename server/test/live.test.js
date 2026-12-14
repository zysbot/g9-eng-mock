'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { once } = require('node:events');
const { createApp } = require('../index');
const { generateRound } = require('../generate');
const { makeModel } = require('../model');
const { fixtureModel } = require('./fixture');

const code = 'test-class-code';
const config = { code, single: 2, max: 5, mode: '1', hashes: [], recent: [] };

async function start(t, ask, options = {}) {
  const app = createApp({ ask, classCode: code, log: () => {}, ...options });
  app.listen(0, '127.0.0.1');
  await once(app, 'listening');
  t.after(() => app.close());
  return (action, body, headers) => fetch(`http://127.0.0.1:${app.address().port}/api/live/` + action, {
    method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', ...headers }
  });
}

function extractQuestions(paper) {
  return paper.sections.flatMap(section => section.items ?? section.groups.flatMap(group =>
    group.b.map((item, i) => ({ ...item, i: group.i + '-' + i }))
  ));
}

test('practice fits the full CAP plan, retains correct shuffled keys, and withholds explanations until allowed', async t => {
  const call = await start(t, fixtureModel());
  assert.equal((await call('round', { ...config, code: 'invalid' })).status, 401);
  assert.equal((await call('round', config, { Origin: 'https://example.org' })).status, 403);
  const generation = await call('round', config);
  assert.equal(generation.status, 200);
  const { id, paper, history, ...rest } = await generation.json();
  const questions = extractQuestions(paper);
  assert.deepEqual(rest, {});
  assert.deepEqual(paper.sections.map(s => s.items?.length ?? s.groups.map(g => g.b.length)), [19, [2, 2, 3, 2, 3, 3, 5], [4]]);
  assert.deepEqual(questions.flatMap((q, i) => q.kind === 'grammar' ? [i + 1] : []), [8, 9, 11, 12, 16, 17, 19]);
  assert.equal(questions.filter(q => q.kind === 'phrase').length, 12);
  assert.equal(questions.length, 43);
  assert.equal(history.length, 27);
  assert.deepEqual(paper.sections[2].groups[0].p.match(/__\d+__/g), ['__1__', '__2__', '__3__', '__4__']);
  for (const q of questions) assert.deepEqual(Object.keys(q).filter(key => !['i', 'vol', 'q', 'o', 'kind'].includes(key)), []);

  const [{ i: qid }] = questions;
  assert.equal((await call('reveal', { id, qid, picked: 0 })).status, 403);
  assert.equal((await call('submit', { id, picks: { [qid]: 0 } })).status, 400);
  const picks = Object.fromEntries(questions.map(q => [q.i, 2]));
  const result = await call('submit', { id, picks });
  assert.equal(result.status, 200);
  const { keys } = await result.json();
  assert.equal(Object.keys(keys).length, 43);
  assert.equal(questions[0].o[keys[qid].a], 'get up');

  const practice = await call('round', { ...config, mode: 'auto' });
  const trial = await practice.json();
  const practiceId = extractQuestions(trial.paper)[0].i;
  assert.equal((await call('reveal', { id: trial.id, qid: practiceId })).status, 400);
  const reveal = await (await call('reveal', { id: trial.id, qid: practiceId, picked: 0 })).json();
  assert.deepEqual(Object.keys(reveal).sort(), ['key', 'picked']);
  const retry = await (await call('reveal', { id: trial.id, qid: practiceId, picked: 1 })).json();
  assert.equal(retry.picked, 0);
});

test('repeated IDs, reused content, out-of-scope drafts, or disagreements cannot produce a paper', async () => {
  const settings = { range: { single: 2, max: 5 }, history: { hashes: [], recent: [] }, signal: AbortSignal.timeout(10000) };
  const first = await generateRound({ ...settings, ask: fixtureModel() });
  const history = { hashes: first.history.map(x => x.hash), recent: first.history };
  await assert.rejects(generateRound({ ...settings, history, ask: fixtureModel() }), /太接近/);
  await assert.rejects(generateRound({ ...settings, ask: fixtureModel({ mismatch: true }) }), /盲答/);
  await assert.rejects(generateRound({ ...settings, ask: fixtureModel({ invalidScope: true }) }), /outside/);
  const next = await generateRound({ ...settings, history, ask: fixtureModel({ vary: true }) });
  assert.notEqual(first.id, next.id);
  assert(next.history.every(x => !history.hashes.includes(x.hash)));
});

test('a failed block can be regenerated and checked again', async () => {
  const fixture = fixtureModel();
  let firstCloze = true;
  let clozeDrafts = 0;
  const ask = async args => {
    const result = await fixture(args);
    if (args.input.plan.kind !== 'cloze') return result;
    if (args.schemaName === 'draft_questions') clozeDrafts++;
    if (args.schemaName === 'blind_review' && firstCloze) {
      firstCloze = false;
      result.items[0].valid = false;
    }
    return result;
  };
  const round = await generateRound({
    range: { single: 2, max: 5 }, history: { hashes: [], recent: [] }, ask, signal: AbortSignal.timeout(10000)
  });
  assert.equal(Object.keys(round.answers).length, 43);
  assert.equal(clozeDrafts, 2);
});

test('validates the model adapter request and rejects incomplete output', async () => {
  const answer = { items: [] };
  let response = { status: 'completed', output: [{ content: [{ type: 'output_text', text: JSON.stringify(answer) }] }] };
  const ask = makeModel({
    key: 'fake-model-key', name: 'gpt-5.4-mini',
    fetchResponse: async (url, init) => {
      assert.equal(url, 'https://api.openai.com/v1/responses');
      const request = JSON.parse(init.body);
      assert.equal(request.store, false);
      assert.equal(request.text.format.strict, true);
      return Response.json(response);
    }
  });
  const request = { schema: {}, schemaName: 'test', input: {}, instructions: 'Test' };
  assert.deepEqual(await ask(request), answer);
  response = { status: 'incomplete', output: [] };
  await assert.rejects(ask(request), /Incomplete/);
});

test('generation respects availability and fails without exposing keys', async t => {
  const call = await start(t, fixtureModel({ delay: 80 }), { dailyLimit: 1, timeout: 30 });
  const timedOut = await call('round', config);
  assert.equal(timedOut.status, 503);
  assert.match((await timedOut.json()).error, /超時/);
  assert.equal((await call('round', config)).status, 429);
});
