'use strict';

const assert = require('node:assert/strict');
const editions = require('../assets/editions.js');
const { scope } = require('./tag-scope.json');

function staticRows(passage, pattern) {
  return passage.split('\n').map(line => pattern.exec(line)).filter(Boolean).map(match => match.slice(1));
}

function answer(item, correct) {
  const options = [item.key, ...item.other];
  assert.equal(options.length, 4);
  assert.equal(new Set(options).size, 4);
  assert.equal(options.filter(correct).length, 1, JSON.stringify(item));
  assert(correct(item.key), JSON.stringify(item));
  assert(item.why.length > 12);
}

function readRoute(group) {
  const rows = staticRows(group.passage, /^(Room [A-D]) \/ (\w+) \/ (\w+)$/);
  const [a, b, c] = group.items;
  const find = (day, supplies) => value => rows.some(([room, d, gear]) => room + '.' === value && day === d && gear === supplies);
  const [, dayA, gearA] = /open on (\w+), with (\w+) in it/.exec(a.q);
  const [, dayB] = /is free only on (\w+)\./.exec(group.passage);
  const [, gearB] = /“(\w+), please/.exec(group.passage);
  const [, dayC, gearC] = /only on (\w+)\. The club is still looking for (\w+)/.exec(c.q)
    || /there on (\w+), but with (\w+)/.exec(c.q);
  answer(a, find(dayA, gearA));
  answer(b, find(dayB, gearB.toLowerCase()));
  answer(c, find(dayC, gearC));
  assert.notEqual(b.key, c.key);
}

function readTimeline(group) {
  const rows = staticRows(group.passage, /^(\d+:\d\d) \/ (.+)$/);
  const [a, b, c] = group.items;
  const [, at] = /at (\d+:\d\d)/.exec(a.q);
  answer(a, value => rows.some(([t, job]) => t === at && job + '.' === value));
  const [, direction, quoted] = /just (before|after) “(.+)”/.exec(b.q);
  const index = rows.findIndex(([, job]) => quoted === job) + (direction === 'after' ? 1 : -1);
  answer(b, value => rows[index][1] + '.' === value);
  const [, limit, boundary] = /are (before|after) (\d+:\d\d)/.exec(c.q);
  const jobs = rows.filter(([t]) => limit === 'before' ? t < boundary : t > boundary).map(([, job]) => job.toLowerCase());
  assert.equal(jobs.length, 2);
  answer(c, value => value.toLowerCase() === jobs.join(' and ') + '.');
}

function readComparison(group, vol) {
  const rows = Object.fromEntries(staticRows(group.passage, /^([A-D]) \/ (\d+) \/ (\d+)$/).map(([place, a, b]) => [place, [Number(a), Number(b)]]));
  const [a, b, c] = group.items;
  const [, place, time] = /are at ([A-D]) in the (morning|afternoon)/.exec(a.q);
  answer(a, value => Number(value) === rows[place][time === 'morning' ? 0 : 1]);
  if (vol < 4) {
    const [, quantity, timeB] = /is at (\d+) \w+ in the (morning|afternoon)/.exec(b.q);
    answer(b, value => rows[value[0]][timeB === 'morning' ? 0 : 1] === Number(quantity));
    const [, target] = /counts for ([A-D])/.exec(c.q);
    answer(c, value => value === `Morning: ${rows[target][0]}. Afternoon: ${rows[target][1]}.`);
  } else {
    const [, timeB] = /in the (morning|afternoon)/.exec(b.q);
    const column = timeB === 'morning' ? 0 : 1;
    answer(b, value => rows[value[0]][column] === Math.max(...Object.values(rows).map(row => row[column])));
    const [, target] = /about ([A-D])/.exec(c.q);
    const data = rows[target];
    answer(c, value => {
      if (value.includes('the same number')) return data[0] === data[1];
      const [, n, direction, timeC] = /has (\d+) (more|fewer) \w+ in the (morning|afternoon)/.exec(value);
      const delta = timeC === 'morning' ? data[0] - data[1] : data[1] - data[0];
      return Number(n) === Math.abs(delta) && (delta > 0 ? direction === 'more' : direction === 'fewer');
    });
  }
}

const grammar = [
  [['There are', 'Show'], ['are', 'find']],
  [['wrote', 'any'], ['were', 'brought']],
  [['to put', 'were reading'], ['to know', 'were looking']],
  [['choose', 'closer'], ['the other', 'put']],
  [['has written', 'who'], ['has used', 'who']],
  [['so', 'So do I'], ['so', 'So have I']],
];

function readCloze(group, vol, index) {
  const items = group.items;
  const fixed = grammar[vol - 1][Math.floor(index / 3) % 2];
  assert.deepEqual([...group.passage.matchAll(/__(\d+)__/g)].map(x => Number(x[1])), [1, 2, 3, 4]);
  for (let i = 0; i < fixed.length; i++) answer(items[i], value => value === fixed[i]);
  const [, good, wrong] = /Bring a (\w+) card, not a (\w+) card/.exec(group.passage);
  const [, meeting] = /room at (\d+:\d\d)/.exec(group.passage);
  const [, arrival, held] = /At (\d+:\d\d), \w+ is in the hall with a (\w+) card/.exec(group.passage);
  assert.equal(held, wrong);
  assert.notEqual(good, wrong);
  const minutes = time => Number(time.split(':')[0]) * 60 + Number(time.split(':')[1]);
  assert(group.passage.includes('Two minutes for the card.'));
  assert(minutes(arrival) + 2 < minutes(meeting));
  answer(items[2], value => value === `Go back for the ${good} card`);
  answer(items[3], value => value === `We can get to the room before ${meeting}`);
}

assert.equal(editions.parse('E1-1-00'), null);
assert.equal(editions.parse('E1-6-49'), null);
assert.equal(editions.parse('E2-4-01'), null);
const fingerprints = new Set();
for (let vol = 1; vol <= 6; vol++) {
  for (let index = 0; index < editions.count; index++) {
    const edition = editions.make(vol, index);
    assert.deepEqual(editions.parse(edition.code), {vol, index});
    assert.deepEqual(editions.make(vol, index), edition);
    const {groups} = edition;
    const fingerprint = JSON.stringify(groups.map(group => [group.passage, group.items.map(item => item.q)]));
    assert(!fingerprints.has(fingerprint), edition.code);
    fingerprints.add(fingerprint);
    assert.deepEqual(groups.map(group => group.items.length), [4, 3, 3, 3]);
    for (const group of groups) {
      for (const item of group.items) assert(scope[`v${vol}`].includes(item.tag), edition.code + ' ' + item.tag);
    }
    readCloze(groups[0], vol, index);
    readRoute(groups[1]);
    readTimeline(groups[2]);
    readComparison(groups[3], vol);
  }
}
console.log(`${fingerprints.size} 個可重現的不同版次，${fingerprints.size * 13} 道版次題目通過答案、干擾項及分冊標籤檢查。`);
