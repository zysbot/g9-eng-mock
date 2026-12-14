'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const practice = require('../../assets/focus-practice');
const source = Array.from({ length: 6 }, (_, i) => require('../../content/v' + (i + 1)));
const now = Date.now();
const day = 86400000;

const books = source.map(book => {
  const result = { vol: book.vol };
  for (const kind of ['phrase', 'grammar', 'cloze', 'reading']) {
    result[kind] = book[kind].map((entry, i) => ({
      ...entry,
      i: `v${book.vol}-${kind[0]}${i}`,
      ...(entry.items ? { b: entry.items } : {})
    }));
  }
  return result;
});
const catalog = practice.catalogFor(books, item => ({ t: item.tag }));

function plans(book, short) {
  const limits = short ? [3, 2, 1, 1] : [11, 8, 3, 4];
  return ['phrase', 'grammar', 'cloze', 'reading'].map((kind, i) => ({
    kind, grouped: i >= 2, limit: limits[i], entries: book[kind]
  }));
}
function state(overrides = {}) {
  return { wrong: {}, wrongGroups: {}, seen: {}, flagged: {}, attempts: [], ...overrides };
}

test('builds full and short rounds in all books while retaining entire passages', () => {
  for (const book of books) {
    for (const n of [12, 43]) {
      const paper = practice.select(plans(book, n === 12), n, state(), catalog);
      assert.deepEqual(paper.focus.mix, { wrong: 0, related: 0, general: n });
      const counts = paper.sections.map(s => s.items?.length ?? s.groups.reduce((total, g) => total + g.b.length, 0));
      assert.deepEqual(counts, n === 12 ? [3, 2, 4, 3] : [11, 8, 12, 12]);
      for (const section of paper.sections) {
        assert.equal(new Set((section.items ?? section.groups).map(item => item.i)).size, section.items?.length ?? section.groups.length);
        assert((section.items ?? section.groups).every(item => item.i.startsWith('v' + book.vol + '-')));
      }
    }
  }
});

test('targets wrong subquestions and fresh matching skills while keeping flagged passages out', () => {
  const missed = 'v1-r14-1';
  const stateA = state({
    seen: { 'v1-r14': now - 2 * day },
    attempts: [{ at: now - 2 * day, items: [[missed, 0], ['v1-r14-0', 1]] }]
  });
  const paper = practice.select(plans(books[0], false), 43, stateA, catalog);
  assert.equal(paper.focus.mix.wrong, 1);
  assert(paper.sections[3].groups.some(g => g.i === 'v1-r14'));

  const crossBooks = plans({ ...books[0], reading: [...books[0].reading, ...books[1].reading] }, false);
  const mixed = practice.select(crossBooks, 43, stateA, catalog);
  assert(mixed.focus.mix.related >= 1);
  assert(mixed.sections[3].groups.some(g => g.i === 'v2-r15'));

  const flagged = practice.select(crossBooks, 43, { ...stateA, flagged: { 'v1-r14-0': true } }, catalog);
  assert(!flagged.sections[3].groups.some(g => g.i === 'v1-r14'));
  assert.equal(flagged.focus.mix.wrong, 0);
});

test('only reports distinct new questions and keeps a corrected original eligible for a follow-up', () => {
  const id = 'v1-r14-1';
  const recent = at => ({ at: now - at * day, items: [[id, at > 2 ? 0 : 1]] });
  const attempts = [recent(3), recent(2), recent(1)];
  const report = practice.summary(attempts, catalog, {}, now);
  assert.match(report, /完成 3 回/);
  assert.match(report, /依語境理解詞義（重做已答對/);
  assert.match(report, /不足以比較兩週/);
  const checked = practice.summary([...attempts,
    { at: now - day, items: [['v2-r15-1', 1]] }], catalog, {}, now);
  assert.doesNotMatch(checked, /重做已答對/);
});
