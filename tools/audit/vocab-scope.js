#!/usr/bin/env node
/*
 * 詞彙分級查核：用大考中心《高中英文參考詞彙表》第 4～6 級（使用者提供，官方版權所有，
 * 不放進這個 repo）取代原本「真卷語料當基準」的替代方案。
 *
 * 這份字表只收第 4～6 級（高中新增），第 1～3 級（大致對應國中）沒有收錄。所以：
 *   - 一個字「在表上」(4/5/6 級) → 確認是官方認可的高中字彙，可以放心引用
 *   - 一個字「不在表上」不代表超綱——它可能是第 1～3 級（國中已教，大量存在），
 *     只有同時「也沒出現在 12 份真卷語料」的，才拉進待確認清單
 *
 *   node tools/audit/vocab-scope.js --levels <ceec-vocab-levels.json> --official <official.json> [--json out.json]
 */
const fs = require('fs');
const path = require('path');
const { extract } = require('./extract-bank');

function words(s) { return (String(s).match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g) || []); }
function lower(s) { return words(s).map(w => w.toLowerCase()); }

// 字表裡的詞條有兩種變形："accomplish(ment)" 代表 accomplish 與 accomplishment 都算，
// "witch/wizard" 代表兩個字各自獨立計分。展開成單純小寫字串的集合。
function expandEntry(entry) {
  const out = [];
  for (const alt of entry.split('/')) {
    const m = alt.match(/^(.*?)\(([a-z]+)\)$/i);
    if (m) { out.push(m[1].toLowerCase()); out.push((m[1] + m[2]).toLowerCase()); }
    else out.push(alt.toLowerCase());
  }
  return out;
}

function loadLevels(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const levelOf = new Map();
  for (const [lvl, entries] of Object.entries(data.levels)) {
    for (const e of entries) for (const w of expandEntry(e)) {
      if (!levelOf.has(w)) levelOf.set(w, +lvl); // 同字出現在多級，取較低（較先教）的那一級
    }
  }
  return { levelOf, meta: { source: data.source, counts: data.counts } };
}

// 粗略還原成字典形：去掉常見的字尾變化（含構詞衍生）再查一次。這不是嚴謹的詞形還原器，
// 只是候選字產生器——candidate 查不到字表就直接放棄，不會因為猜錯而誤判。
function baseForms(w) {
  const out = new Set([w]);
  const add = s => { if (s && s.length > 1) out.add(s); };
  // 雙寫子音 + ing/ed（transferring→transfer、stopped→stop）
  const dbl = w.match(/^(.*?)([bcdfgklmnprtv])\2(ing|ed)$/);
  if (dbl) add(dbl[1] + dbl[2]);
  if (/ies$/.test(w)) add(w.replace(/ies$/, 'y'));
  if (/ied$/.test(w)) add(w.replace(/ied$/, 'y'));
  if (/([^aeiou])es$/.test(w)) add(w.replace(/es$/, ''));
  if (/s$/.test(w) && !/ss$/.test(w)) add(w.replace(/s$/, ''));
  if (/ing$/.test(w)) { add(w.replace(/ing$/, '')); add(w.replace(/ing$/, 'e')); }
  if (/ed$/.test(w)) { add(w.replace(/ed$/, '')); add(w.replace(/ed$/, 'e')); }
  if (/ly$/.test(w)) add(w.replace(/ly$/, ''));
  // 常見構詞字尾：抽掉之後再查一次基底詞（查不到就放棄，不強求）
  const suffixes = [
    ['ations', ''], ['ation', ''], ['ation', 'ate'], ['ition', ''],
    ['ssion', 'ss'], ['ssion', ''], ['sion', 'se'], ['sion', 'd'], ['sion', ''],
    ['ibility', 'ible'], ['ability', 'able'], ['ity', ''], ['ity', 'e'],
    ['ments', ''], ['ment', ''], ['ances', ''], ['ance', ''], ['ences', ''], ['ence', ''],
    ['ness', ''], ['ness', 'y'], ['able', ''], ['able', 'e'], ['ible', ''], ['ible', 'e'],
    ['ives', ''], ['ive', ''], ['ive', 'e'], ['ers', ''], ['er', ''], ['ors', ''], ['or', ''],
    ['als', ''], ['al', ''], ['ful', ''], ['less', ''], ['ize', ''], ['ise', ''],
    ['ize', 'e'], ['ise', 'e']
  ];
  for (const [suf, rep] of suffixes) if (w.endsWith(suf)) add(w.slice(0, -suf.length) + rep);
  return [...out];
}

function lookup(levelOf, w) {
  for (const f of baseForms(w)) if (levelOf.has(f)) return levelOf.get(f);
  return null;
}

// 字表不收、但由表內單字直接組成的字：加字首（un-readable）、加字尾、或兩字合成（smart-phone）。
// 只用來縮小「可能超綱」的候選名單，不計入字表涵蓋率。
const PREFIXES = ['un', 'in', 'im', 'ir', 'dis', 'mis', 're', 'inter', 'multi', 'non', 'over', 'under'];
function derivable(levelOf, w) {
  const known = x => x.length >= 3 && [x, ...baseForms(x)].some(f => f.length >= 3 && levelOf.has(f));
  const stems = new Set([w]);
  for (const f of baseForms(w)) for (const g of baseForms(f)) stems.add(g);
  if (/iest$/.test(w)) stems.add(w.replace(/iest$/, 'y'));
  if (/ier$/.test(w)) stems.add(w.replace(/ier$/, 'y'));
  if (/est$/.test(w)) { stems.add(w.replace(/est$/, '')); stems.add(w.replace(/est$/, 'e')); }
  for (const s of stems) {
    if (s !== w && s.length >= 4 && known(s)) return true;
    for (const p of PREFIXES) if (s.startsWith(p) && s.length - p.length >= 4 && known(s.slice(p.length))) return true;
    for (let i = 3; i <= s.length - 3; i++) if (levelOf.has(s.slice(0, i)) && levelOf.has(s.slice(i))) return true;
  }
  return false;
}

function buildRefCorpus(official) {
  const ref = new Set();
  for (const p of official.papers) {
    for (const sec of Object.values(p.sections)) {
      for (const g of (Array.isArray(sec) ? sec : [sec])) {
        if (!g) continue;
        for (const w of lower(g.passage || '')) ref.add(w);
        for (const o of (g.pool || [])) for (const w of lower(o)) ref.add(w);
        for (const it of (g.items || [])) {
          for (const w of lower(it.stem || '')) ref.add(w);
          for (const o of (it.options || [])) for (const w of lower(o)) ref.add(w);
        }
        if (g.stem) for (const w of lower(g.stem)) ref.add(w);
        for (const o of (g.options || [])) for (const w of lower(o)) ref.add(w);
      }
    }
  }
  return ref;
}

function run(levelsFile, officialPath) {
  const { levelOf, meta } = loadLevels(levelsFile);
  const official = JSON.parse(fs.readFileSync(officialPath, 'utf8'));
  const refCorpus = buildRefCorpus(official);
  const rows = extract();

  // 每個字出現在哪些題目／組（去重），含共用選項題的正解一起算進去（跟 calibrate.js 一致）。
  const occ = new Map(); // word -> Set(ids)
  const seenGroup = new Set();
  for (const r of rows) {
    const texts = [r.stem, r.passage, ...(r.options || [])].filter(Boolean);
    if (r.group && !seenGroup.has(r.group)) seenGroup.add(r.group);
    for (const t of texts) for (const w of lower(t)) {
      if (!occ.has(w)) occ.set(w, new Set());
      occ.get(w).add(r.id);
    }
  }

  const byLevel = { 4: 0, 5: 0, 6: 0 };
  const matched = [];
  const unmatched = [];
  let skippedCompound = 0;
  for (const [w, ids] of occ) {
    // 連字號複合詞（nineteenth-century）與所有格('s)不是字表會收的詞條，拆開看，
    // 不要整串去比對，否則每個合法複合詞都會被誤判成查無此字。
    if (w.includes('-') || w.endsWith("'s") || w.endsWith('’s')) { skippedCompound++; continue; }
    const lvl = lookup(levelOf, w);
    if (lvl) { byLevel[lvl] = (byLevel[lvl] || 0) + 1; matched.push({ word: w, level: lvl, uses: ids.size }); }
    else if (!refCorpus.has(w)) unmatched.push({ word: w, uses: ids.size, examples: [...ids].slice(0, 3) });
  }
  matched.sort((a, b) => b.level - a.level || b.uses - a.uses);
  unmatched.sort((a, b) => b.word.length - a.word.length || b.uses - a.uses);

  const totalDistinct = occ.size;
  const candidates = unmatched.filter(x => x.word.length >= 7);
  // 用「次數」再篩一層：一個字如果在題庫裡被重複用了很多次，幾乎可以肯定是常見字
  // （真正罕見／超綱的字不會反覆出現），只是沒被我們手上這兩份有限語料收錄，不是真的疑慮。
  // 只有「字長≥7 且只出現 1～2 次」才是真正值得人工看一眼的候選。
  const likelyCommon = candidates.filter(x => x.uses >= 5);
  const rare = candidates.filter(x => x.uses <= 2);
  const flagged = rare.filter(x => !derivable(levelOf, x.word));

  return {
    source: meta.source,
    totalDistinctWords: totalDistinct,
    skippedCompoundOrPossessive: skippedCompound,
    confirmedInLevels456: matched.length,
    byLevel,
    coverageRate: +(matched.length / totalDistinct).toFixed(3),
    likelyCommonButUnmatchedCount: likelyCommon.length,
    // 「不在 4-6 級表、也不在真卷語料」、字長 ≥7 且只出現 1～2 次的字——最可能需要
    // 人工確認的候選，但仍可能只是沒收進這份表的第 1-3 級變化形或專有名詞，不是定論。
    derivedCount: rare.length - flagged.length,
    flaggedCount: flagged.length,
    flagged,
    level6Sample: matched.filter(x => x.level === 6).slice(0, 30)
  };
}

module.exports = { loadLevels, expandEntry, lookup, baseForms, derivable, buildRefCorpus, run };

if (require.main === module) {
  const argv = process.argv.slice(2);
  const arg = name => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : null; };
  const levelsFile = arg('--levels') || path.join(process.env.HOME || '', 'corpus/ceec-vocab-levels.json');
  const officialPath = arg('--official') || path.join(process.env.HOME || '', 'corpus/official.json');
  const res = run(levelsFile, officialPath);
  console.log(`詞彙分級查核（來源：${res.source}）`);
  console.log(`原創題庫共用了 ${res.totalDistinctWords} 個不同字型`);
  console.log(`其中 ${res.confirmedInLevels456} 個可在官方第 1～6 級表上確認（涵蓋率 ${(res.coverageRate * 100).toFixed(1)}%）`);
  console.log(`  第1級 ${res.byLevel[1] || 0}　第2級 ${res.byLevel[2] || 0}　第3級 ${res.byLevel[3] || 0}　第4級 ${res.byLevel[4]}　第5級 ${res.byLevel[5]}　第6級 ${res.byLevel[6]}`);
  console.log(`同時不在官方第 1～6 級表、也不在 12 份真卷語料，且字長 ≥7 的字：${res.flaggedCount + res.likelyCommonButUnmatchedCount} 個`);
  console.log(`  其中出現 ≥5 次的有 ${res.likelyCommonButUnmatchedCount} 個——重複出現這麼多次幾乎可以肯定是常見字，只是沒被這兩份語料收錄，不是真的疑慮`);
  console.log(`  只出現 1～2 次、但由表內單字衍生或合成的有 ${res.derivedCount} 個，不列入候選`);
  console.log(`  可能超出字表的候選（只出現 1～2 次）：${res.flaggedCount} 個`);
  console.log('  ' + res.flagged.slice(0, 40).map(x => `${x.word}(${x.uses})`).join('、'));
  const out = arg('--json');
  if (out) fs.writeFileSync(out, JSON.stringify(res, null, 1));
}
