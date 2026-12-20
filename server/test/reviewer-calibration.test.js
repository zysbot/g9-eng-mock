'use strict';
/*
 * 國中盲答審題與校準集。這些測試不呼叫模型：用假的審題者回應，
 * 守住「送出去的內容不含答案」「國中用國中的審題說明」「校準集的種子還套得上」
 * 以及抓到／誤報的計分規則。
 */
const test = require('node:test');
const assert = require('node:assert');
const { extract } = require('../../tools/audit/extract-bank');
const { reviewerFor, buildPrompts, run } = require('../../tools/audit/blind-review');
const { loadSet, materialize, scoreCase, summarize, buildSet } = require('../../tools/audit/calibrate-reviewer');

test('國中審題說明：講會考與國中範圍，不提學測', () => {
  const j = reviewerFor('junior');
  assert.match(j, /會考/);
  assert.match(j, /2000/);
  assert.doesNotMatch(j, /學測|大考中心/);
  assert.match(reviewerFor('senior'), /學測/);
  assert.throws(() => reviewerFor('elementary'));
  // 舊版說明把第 2 條重複貼了兩次。
  assert.equal(reviewerFor('senior').split('2. 逐個干擾項辯護').length, 2);
});

test('國中送審輸入：沒有真卷語料也能產生，且不含答案、解說、考點', () => {
  const rows = extract('junior').slice(0, 40);
  const prompts = buildPrompts(rows, null, 3, 'junior');
  assert.equal(prompts.length, 40);
  for (const { row, prompt } of prompts) {
    assert.deepEqual(prompt.officialExamples, []);
    assert.match(prompt.book, /^國中第[1-6]冊$/);
    const text = JSON.stringify(prompt);
    assert.ok(!('ansIndex' in prompt) && !('why' in prompt) && !('tag' in prompt));
    assert.ok(!text.includes(row.why), `${row.id} 的解說混進送審輸入`);
  }
});

test('審題執行：國中批次帶的是國中審題說明', async () => {
  const rows = extract('junior').slice(0, 6);
  const seen = [];
  const ask = async ({ instructions, input }) => {
    seen.push(instructions);
    return { items: input.items.map(() => ({ answer: 0 })) };
  };
  const out = await run(buildPrompts(rows, null, 3, 'junior'), ask, { stage: 'junior' });
  assert.equal(out.length, 6);
  assert.ok(seen.length >= 2 && seen.every(s => s === reviewerFor('junior')));
});

test('校準集：約 100 題，六組都有，種子仍套得上現在的題庫', () => {
  const cases = loadSet();
  assert.ok(cases.length >= 90 && cases.length <= 120, `校準集 ${cases.length} 題`);
  const groups = new Set(cases.map(c => `${c.stage}/${c.type}`));
  for (const g of ['junior/clean', 'senior/clean', 'junior/wrong-key', 'senior/wrong-key', 'junior/two-correct', 'senior/two-correct']) {
    assert.ok(groups.has(g), `缺少 ${g}`);
  }
  // materialize 會檢查種子對應的原選項與原答案，題庫改過就丟錯。
  const rows = materialize(cases);
  assert.equal(new Set(rows.map(r => r.id)).size, cases.length, '案例編號不可重複');
  for (const c of cases.filter(x => x.type === 'two-correct')) {
    const r = rows.find(x => x.id === c.case);
    assert.equal(r.options[c.option], c.to);
    assert.notEqual(r.ansIndex, c.option);
  }
  // 存檔的校準集要跟 --build 重建的結果一致，否則就是題庫變了卻沒重建。
  assert.deepEqual(buildSet(), cases, '校準集與題庫不同步：請跑 node tools/audit/calibrate-reviewer.js --build');
});

test('校準計分：誤報、抓到、漏報', () => {
  const row = { id: 'c1', options: ['at', 'in', 'on', 'for'], ansIndex: 0, stem: 'good ___ math', passage: '' };
  const defenses = (holds = []) => [1, 2, 3].map(option => ({ option, bestCase: '理由', holds: holds.includes(option), reason: '判斷' }));
  const ok = { answer: 0, unique: true, evidence: 'good', defenses: defenses(), scopeFit: true };
  assert.equal(scoreCase({ type: 'clean' }, row, ok).status, 'ok');
  assert.equal(scoreCase({ type: 'clean' }, row, { ...ok, answer: 2 }).status, 'false-alarm');
  // 錯誤答案鍵：row.ansIndex 已被改成 1，審題者答 0（原本的正解）→ 抓到，且找回正解。
  const wk = scoreCase({ type: 'wrong-key', trueKey: 0 }, { ...row, ansIndex: 1 }, ok);
  assert.deepEqual([wk.status, wk.foundTrueKey], ['caught', true]);
  assert.equal(scoreCase({ type: 'wrong-key', trueKey: 0 }, { ...row, ansIndex: 1 }, { ...ok, answer: 1 }).status, 'missed');
  // 雙解：被換掉的選項 2 辯護成立 → 抓到；什麼都沒發現 → 漏報。
  assert.equal(scoreCase({ type: 'two-correct', option: 2 }, row, { ...ok, unique: false, defenses: defenses([2]) }).status, 'caught');
  assert.equal(scoreCase({ type: 'two-correct', option: 2 }, row, ok).status, 'missed');
  assert.equal(scoreCase({ type: 'clean' }, row, null).status, 'error');
});

test('校準摘要：沒跑到的案例另計，不算成抓到或誤報', () => {
  const cases = loadSet().slice(0, 3);
  const rows = materialize(cases);
  const sum = summarize(cases, rows, []);
  const g = Object.values(sum.groups)[0];
  assert.equal(g['not-run'], g.n);
  assert.equal(g.caught + g['false-alarm'], 0);
});
