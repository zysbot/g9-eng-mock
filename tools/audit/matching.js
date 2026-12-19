#!/usr/bin/env node
/*
 * 共用選項題型（文意選填 10 選 10、篇章結構 5 選 4）的唯一性，不是逐格判斷的問題。
 *
 * 單看一格，池子裡常常有兩三個字都填得進去；真正擋住第二組答案的是「每個字只
 * 用一次」這個全域限制。所以正確的問法是：**在文法上說得通的填法裡，正解那一組
 * 是不是唯一的完美配對？**
 *
 * 作法：把（格, 字）畫成二分圖，只要該字的詞性能滿足該格的需求就連邊，然後數
 * 完美配對的數量。
 *   - 只有 1 組 → 光靠文法就唯一，語意不必再擔保。
 *   - 有多組     → 文法擋不住，唯一性全靠語意；把替代配對列出來給人／模型判。
 *
 * 詞性是用字尾規則與小字典推的，推不出來的一律連邊（寧可多報），所以「多組」是
 * 需要覆核的訊號，不是定罪。
 *
 *   node tools/audit/matching.js [--json 輸出] [--group s2-w3]
 */
const fs = require('fs');
const { extract } = require('./extract-bank');
const { posOf } = require('./unique-answer');

// 從解說裡抓作者自己寫的詞性，比字尾規則可靠。
function declaredPos(why) {
  if (!why) return null;
  // 「avoid 接名詞」是在講受詞，不是在講這一格的詞性，所以「接／後接」前面的詞性不算數。
  const own = why.replace(/[接後]\s*(名詞|動詞|形容詞|副詞)/g, '');
  if (/形容詞/.test(own)) return 'adj';
  if (/副詞/.test(own)) return 'adv';
  if (/名詞/.test(own)) return 'noun';
  if (/不定詞|原形|動詞/.test(own)) return 'verb';
  return null;
}

function compatible(need, have) {
  if (!need || !have) return true;
  if (need === have) return true;
  // 判不出來的一律相容，寧可多報。
  if (need === 'unknown' || have === 'unknown' || need === 'phrase' || have === 'phrase') return true;
  if (need === 'verbform' || have === 'verbform') return true;
  return false;
}

// 數完美配對；超過 limit 就停，不必數完。
function countMatchings(adj, limit = 50) {
  const n = adj.length;
  const used = new Array(n).fill(false);
  const found = [];
  (function go(i, pick) {
    if (found.length >= limit) return;
    if (i === n) { found.push(pick.slice()); return; }
    for (const j of adj[i]) {
      if (used[j]) continue;
      used[j] = true; pick.push(j);
      go(i + 1, pick);
      pick.pop(); used[j] = false;
      if (found.length >= limit) return;
    }
  })(0, []);
  return found;
}

function analyze(groupRows) {
  const pool = groupRows[0].options;
  const intended = groupRows.map(r => r.ansIndex);
  const need = groupRows.map(r => declaredPos(r.why) || posOf(r.answer));
  const have = pool.map(w => posOf(w));
  // 詞性推定只是啟發式，不是事實。正解那條邊一定保留，推定與正解打架時另外記下來，
  // 不要讓啟發式把作者的正解判成不合法。
  const adj = need.map((nd, i) => {
    const row = pool.map((_, j) => j).filter(j => compatible(nd, have[j]));
    if (!row.includes(intended[i])) row.push(intended[i]);
    return row.sort((a, b) => a - b);
  });
  const posDisagreement = groupRows.map((r, i) => ({
    id: r.id, blank: r.blankNo, answer: r.answer, need: need[i], guessed: have[intended[i]]
  })).filter(x => !compatible(x.need, x.guessed));
  const matchings = countMatchings(adj);
  const key = intended.join(',');
  const alternatives = matchings.filter(m => m.join(',') !== key);
  // 每一格在文法上還有幾個字填得進去
  const perBlank = groupRows.map((r, i) => ({
    id: r.id, blank: r.blankNo, answer: r.answer, need: need[i],
    fits: adj[i].filter(j => j !== intended[i]).map(j => pool[j])
  }));
  return {
    group: groupRows[0].group, kind: groupRows[0].kind, title: groupRows[0].title,
    pool, intendedInGraph: adj.every((row, i) => row.includes(intended[i])),
    matchings: matchings.length, alternatives: alternatives.length, posDisagreement,
    sampleAlternative: alternatives[0] ? alternatives[0].map(j => pool[j]) : null,
    perBlank
  };
}

function groups(rows) {
  const g = new Map();
  for (const r of rows.filter(x => x.shared)) {
    if (!g.has(r.group)) g.set(r.group, []);
    g.get(r.group).push(r);
  }
  for (const v of g.values()) v.sort((a, b) => a.blankNo - b.blankNo);
  return g;
}

if (require.main === module) {
  const rows = extract();
  const only = process.argv.includes('--group') ? process.argv[process.argv.indexOf('--group') + 1] : null;
  const out = [];
  for (const [gid, g] of groups(rows)) {
    if (only && gid !== only) continue;
    out.push(analyze(g));
  }
  const byKind = {};
  for (const a of out) {
    byKind[a.kind] = byKind[a.kind] || { n: 0, unique: 0, multi: 0, notInGraph: 0, worst: 0 };
    const b = byKind[a.kind];
    b.n++;
    if (a.alternatives === 0) b.unique++; else b.multi++;
    if (!a.intendedInGraph) b.notInGraph++;
    b.worst = Math.max(b.worst, a.alternatives);
  }
  console.log('共用選項題型的配對唯一性（只看文法相容；語意另外判）');
  for (const [k, v] of Object.entries(byKind)) {
    console.log(`  ${k}：${v.n} 篇，文法上即唯一 ${v.unique} 篇，另有其他配對 ${v.multi} 篇（最多 ${v.worst >= 50 ? '50+' : v.worst} 組）`);
  }
  for (const a of out.filter(x => x.alternatives > 0).slice(0, only ? 99 : 12)) {
    console.log(`\n[${a.group}] ${a.title}：替代配對 ${a.matchings >= 50 ? '50+' : a.alternatives} 組`);
    for (const b of a.perBlank.filter(x => x.fits.length)) {
      console.log(`   第${b.blank}格 正解 ${b.answer}（${b.need}）文法上也填得進去：${b.fits.join('、')}`);
    }
  }
  const ji = process.argv.indexOf('--json');
  if (ji >= 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(out, null, 1));
}

module.exports = { analyze, groups, countMatchings };
