#!/usr/bin/env node
'use strict';
/*
 * 猜題線索檢查：只看整個題庫的統計才看得出來的漏洞。
 *
 *   node tools/audit/cue-check.js [--json]
 *
 * 逐題審題時，每一題單獨看都沒問題；但若 73% 的正解都是最長選項，學生不讀題、只挑最長的
 * 也能猜對大半。這種線索只有把同型題放在一起數才會出現，所以獨立成一支，接在 npm test。
 *
 * 量的東西（每個學制 × 題型各算一次）：
 *   keyLongest    正解是最長選項（含並列）的比率。真卷學測約 28%，隨機 25%。
 *   keyShortest   正解是最短選項的比率。太高同樣是線索。
 *   lengthRatio   正解長度 ÷ 干擾項平均長度，取中位數。遠大於 1 代表正解偏長。
 *   absolute      含 always／only 等絕對字眼的比率：正解 vs 干擾項。學生學過「有絕對字眼就不選」。
 *   verbatim      正解整句（4 字以上）原樣出現在文章裡的題數，只算閱讀類。
 *   letters       建置洗牌後正解落在 A–D 的題數，看是否偏向某個位置。
 * 共用選項題（文意選填、五選四篇章結構）每格選項都一樣，不適用前四項，略過。
 */
const { extract } = require('./extract-bank');

const ABSOLUTE = /\b(always|never|all|every|only|completely|none|nothing|everyone|entirely|must)\b/i;
const KINDS = {
  junior: ['phrase', 'grammar', 'cloze', 'reading'],
  senior: ['phrase', 'grammar', 'cloze', 'structure', 'reading']
};

const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const pct = (n, d) => d ? +(100 * n / d).toFixed(1) : 0;
const median = xs => { const s = [...xs].sort((a, b) => a - b); return s.length ? +s[Math.floor(s.length / 2)].toFixed(2) : null; };

function builtLetters(stage) {
  // 建置產物把正解封存起來；答案鍵由 pilot-stats 的對照表重建，避免在這裡重寫解碼。
  const { answerKeys } = require('../pilot-stats');
  const keys = answerKeys(stage);
  const out = {};
  for (const [, v] of keys) {
    if (v.options !== 4) continue;
    (out[v.kind] = out[v.kind] || { A: 0, B: 0, C: 0, D: 0 })[v.letter]++;
  }
  return out;
}

function measure(stage) {
  const rows = extract(stage);
  const letters = builtLetters(stage);
  const result = {};
  for (const kind of KINDS[stage]) {
    const items = rows.filter(r => r.kind === kind && !r.shared && r.options.length === 4);
    let longest = 0, shortest = 0, keyAbs = 0, distAbs = 0, verbatim = 0;
    const ratios = [];
    const examples = { longest: [], absolute: [], verbatim: [] };
    for (const r of items) {
      const lens = r.options.map(o => o.length);
      const key = lens[r.ansIndex];
      const others = lens.filter((_, i) => i !== r.ansIndex);
      if (key === Math.max(...lens)) { longest++; examples.longest.push(r.id); }
      if (key === Math.min(...lens)) shortest++;
      ratios.push(key / (others.reduce((a, b) => a + b, 0) / others.length));
      if (ABSOLUTE.test(r.options[r.ansIndex])) keyAbs++;
      r.options.forEach((o, i) => { if (i !== r.ansIndex && ABSOLUTE.test(o)) { distAbs++; examples.absolute.push(`${r.id}#${i}`); } });
      if (r.passage && kind === 'reading') {
        const k = norm(r.options[r.ansIndex]);
        if (k.split(' ').length >= 4 && norm(r.passage).includes(k)) { verbatim++; examples.verbatim.push(r.id); }
      }
    }
    result[kind] = {
      n: items.length,
      keyLongest: pct(longest, items.length),
      keyShortest: pct(shortest, items.length),
      lengthRatio: median(ratios),
      absolute: { key: pct(keyAbs, items.length), distractor: pct(distAbs, items.length * 3) },
      verbatim,
      letters: letters[kind] || null,
      examples: { longest: examples.longest.slice(0, 5), absolute: examples.absolute.slice(0, 5), verbatim: examples.verbatim }
    };
  }
  return result;
}

function run() {
  return { junior: measure('junior'), senior: measure('senior') };
}

if (require.main === module) {
  const res = run();
  if (process.argv.includes('--json')) { console.log(JSON.stringify(res, null, 2)); return; }
  console.log('學制/題型          題數  正解最長%  正解最短%  長度比  絕對字眼% 正解/干擾  照抄  正解位置 A/B/C/D');
  for (const [stage, kinds] of Object.entries(res)) {
    for (const [kind, m] of Object.entries(kinds)) {
      const L = m.letters ? Object.values(m.letters).join('/') : '—';
      console.log(`${(stage + '/' + kind).padEnd(18)} ${String(m.n).padStart(4)} ${String(m.keyLongest).padStart(9)} ${String(m.keyShortest).padStart(9)} ${String(m.lengthRatio).padStart(7)} ${String(m.absolute.key).padStart(8)}/${String(m.absolute.distractor).padEnd(6)} ${String(m.verbatim).padStart(4)}  ${L}`);
    }
  }
}

module.exports = { run, measure, ABSOLUTE };
