'use strict';
/*
 * 試測工具：答案鍵要能從原稿重建，而且兩個學制都不能壞。
 *
 * 舊版用「建置陣列索引 == 原稿陣列索引」去對正解，但 build.js 的 practiceKind 會把
 * 作者寫成 phrase 的題歸到 grammar，國三路徑因此直接丟
 * Cannot read properties of undefined (reading 'opts')。這一支守住那個回歸。
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { answerKeys, reference, summarize, SENIOR_RANGES } = require('../../tools/pilot-stats');
const { extract } = require('../../tools/audit/extract-bank');

test('試測工具：兩個學制都能由原稿重建答案鍵', () => {
  for (const stage of ['junior', 'senior']) {
    const keys = answerKeys(stage);
    const rows = extract(stage);
    assert.equal(keys.size, rows.length, `${stage} 的答案鍵數量要等於題庫題數`);
    for (const row of rows) {
      const entry = keys.get(row.id);
      assert.ok(entry, `${row.id} 對不到答案鍵`);
      assert.ok(entry.options >= 4, `${row.id} 的選項數不合理`);
      assert.ok('ABCDEFGHIJKL'.slice(0, entry.options).includes(entry.letter), `${row.id} 的答案字母超出選項範圍`);
    }
  }
});

test('試測工具：高三依大題取官方區間，國三取全卷區間', () => {
  const senior = reference('senior');
  assert.deepEqual(Object.keys(senior.bands).sort(), Object.keys(SENIOR_RANGES.gsat).sort());
  // 592 題官方統計扣掉 5 題多選混合題（學測各年第 49 題）= 587 題落在五大題的題號範圍內。
  const total = Object.values(senior.bands).reduce((a, b) => a + b.items, 0);
  assert.equal(total, 587);
  for (const [section, band] of Object.entries(senior.bands)) {
    assert.ok(band.p[0] >= 0 && band.p[1] <= 1, `${section} 的答對率區間超出 0–1`);
    assert.ok(band.pTarget[0] > band.p[0] && band.pTarget[1] < band.p[1], `${section} 的設計落點應窄於觀察極值`);
  }
  const junior = reference('junior');
  assert.deepEqual(Object.keys(junior.bands), ['全卷']);
});

test('試測工具：混用兩個學制的題號會被擋下', () => {
  const file = path.join(os.tmpdir(), `pilot-mix-${process.pid}.csv`);
  fs.writeFileSync(file, 'v1-p0,s1-p0\nA,B\nB,A\n');
  try {
    assert.throws(() => summarize(file, 'senior'), /查不到題號/);
  } finally {
    fs.unlinkSync(file);
  }
});

test('試測工具：高三共用選項題的答案字母可超過 D', () => {
  const keys = answerKeys('senior');
  const wordfill = [...keys.entries()].filter(([, v]) => v.kind === 'wordfill');
  assert.equal(wordfill.length, 200);
  assert.ok(wordfill.every(([, v]) => v.options === 10), '文意選填每題應有 10 個共用選項');
  assert.ok(wordfill.some(([, v]) => 'EFGHIJ'.includes(v.letter)), '應有正解落在 E–J');
  const bank = [...keys.entries()].filter(([, v]) => v.kind === 'sentencebank');
  assert.equal(bank.length, 80);
  assert.ok(bank.every(([, v]) => v.options === 5), '五選四篇章結構每題應有 5 個共用選項');
});
