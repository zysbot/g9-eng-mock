#!/usr/bin/env node
/*
 * 評分器：拿人工標註集去量「解說品質偵測器」本身準不準。
 *
 * 為什麼需要這一層：偵測器是正則，判的是「解說有沒有處理其他選項」。
 * 正則看不懂中文意譯，也看不懂「10:20 更早、11:00 接駁 11:15 到」這種
 * 以事實隱含排除的寫法。沒有標註集就只能靠手感改規則，改到哪裡算哪裡。
 *
 *   node tools/audit/evals/score.js
 */
const fs = require('fs');
const path = require('path');
const { extract } = require('../extract-bank');
const { grade } = require('../explain-quality');

function load(file) {
  return fs.readFileSync(path.join(__dirname, file), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
}

function scoreExplain() {
  const gold = load('explain-gold.jsonl');
  const rows = new Map(extract().map(r => [r.id, r]));
  let tp = 0, fp = 0, tn = 0, fn = 0;
  const wrong = [];
  for (const g of gold) {
    const row = rows.get(g.id);
    if (!row) { wrong.push({ id: g.id, why: '題號不存在' }); continue; }
    const pred = grade(row).excludes;
    if (pred && g.addressesOthers) tp++;
    else if (pred && !g.addressesOthers) { fp++; wrong.push({ id: g.id, kind: 'FP', note: g.note }); }
    else if (!pred && !g.addressesOthers) tn++;
    else { fn++; wrong.push({ id: g.id, kind: 'FN', note: g.note }); }
  }
  const prec = tp / (tp + fp || 1);
  const rec = tp / (tp + fn || 1);
  return { n: gold.length, tp, fp, tn, fn, precision: +prec.toFixed(3), recall: +rec.toFixed(3),
    f1: +(2 * prec * rec / (prec + rec || 1)).toFixed(3), accuracy: +((tp + tn) / gold.length).toFixed(3), wrong };
}

if (require.main === module) {
  const r = scoreExplain();
  console.log(`解說偵測器 vs 人工標註（n=${r.n}）`);
  console.log(`  正確率 ${r.accuracy}｜precision ${r.precision}｜recall ${r.recall}｜F1 ${r.f1}`);
  console.log(`  TP ${r.tp} FP ${r.fp} TN ${r.tn} FN ${r.fn}`);
  if (r.wrong.length) {
    console.log('  判錯的：');
    for (const w of r.wrong) console.log(`   ${w.kind} ${w.id}  ${w.note || w.why}`);
  }
}

module.exports = { scoreExplain };
