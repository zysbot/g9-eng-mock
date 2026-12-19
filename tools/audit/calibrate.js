#!/usr/bin/env node
/*
 * 歷屆學測／指考命題校準：把原創題與真卷放在同一把尺上量四件事——
 *   1. 文章長度
 *   2. 詞彙難度（以真卷語料本身當基準詞表）
 *   3. 推論深度（用同一個題幹分類器跑兩邊）
 *   4. 干擾項設計（選項長度、與原文的字面重疊、正解是否最長）
 *
 *   node tools/audit/calibrate.js <official.json> [--json 輸出] [--words 輸出超綱字清單]
 *
 * 詞彙難度刻意不靠外部字表：大考中心參考詞彙表無法在這個環境取得，而且就算取得，
 * 級別也只是編輯參考。改用「真卷用過的字」當基準——真卷用過，就是學測認可的字。
 * 這個基準有偏誤（12 份卷涵蓋不了所有合格字彙），所以超出基準的字只當「待確認」
 * 清單，不當越級證據。
 */
const fs = require('fs');
const { extract } = require('./extract-bank');
const { officialDocs } = require('./retrieve');

const SECTION_OF = {
  phrase: 'vocab', grammar: 'vocab', cloze: 'cloze',
  wordfill: 'wordfill', structure: 'structure', sentencebank: 'structure', reading: 'reading'
};

function words(s) { return (String(s).match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g) || []); }
function lower(s) { return words(s).map(w => w.toLowerCase()); }

// 題幹分類器：兩邊共用，分類標準才一致。
const STEM_TYPES = [
  ['主旨', /\bmainly about\b|\bbest title\b|\bmain (idea|point|purpose)\b|\bwhat is this passage\b|\bbest describes the passage\b/i],
  ['字義', /closest in meaning|\bmean(s)? in\b|\brefer(s)? to\b|\bthe word\b|\bthe phrase\b/i],
  ['推論', /most likely|can be inferred|\bimply|\bimplied\b|\bsuggest(s|ed)?\b|\bprobably\b|\bwould\b.*\bagree\b/i],
  ['作者意圖', /\bauthor('s)?\b.*\b(purpose|attitude|tone|intend)|\bwhy does the author\b|\btone of\b|\battitude\b/i],
  ['細節', /according to|which of the following is (true|mentioned)|\bwhat\b|\bwhen\b|\bwhere\b|\bwho\b|\bhow (many|much|long)\b|\bwhich\b/i]
];
function stemType(stem) {
  const s = String(stem || '');
  for (const [name, re] of STEM_TYPES) if (re.test(s)) return name;
  return '其他';
}
// 原創題的中文考點也對一份，兩套標記可以互相檢查。
function tagType(tag) {
  const t = String(tag || '');
  if (/主旨|大意|標題/.test(t)) return '主旨';
  if (/字義|語意|詞義|指涉/.test(t)) return '字義';
  if (/推論|推斷|言外|隱含|預測/.test(t)) return '推論';
  if (/意圖|目的|態度|語氣|立場/.test(t)) return '作者意圖';
  if (/細節|找|比對|條件|數據|圖表|時間|計算/.test(t)) return '細節';
  return '其他';
}

function stats(xs) {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const q = p => s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))];
  return { n: s.length, min: s[0], p25: q(0.25), median: q(0.5), p75: q(0.75), max: s[s.length - 1],
    mean: +(s.reduce((a, c) => a + c, 0) / s.length).toFixed(2) };
}

function main(officialPath, opts = {}) {
  const official = JSON.parse(fs.readFileSync(officialPath, 'utf8'));
  const docs = officialDocs(official);
  const rows = extract();

  // ---- 基準詞表：真卷用過的字 ----
  const refVocab = new Set();
  for (const p of official.papers) {
    for (const sec of Object.values(p.sections)) {
      for (const g of (Array.isArray(sec) ? sec : [sec])) {
        if (!g) continue;
        for (const w of lower(g.passage || '')) refVocab.add(w);
        for (const o of (g.pool || [])) for (const w of lower(o)) refVocab.add(w);
        for (const it of (g.items || [])) {
          for (const w of lower(it.stem || '')) refVocab.add(w);
          for (const o of (it.options || [])) for (const w of lower(o)) refVocab.add(w);
        }
        if (g.stem) for (const w of lower(g.stem)) refVocab.add(w);
        for (const o of (g.options || [])) for (const w of lower(o)) refVocab.add(w);
      }
    }
  }

  const out = { refVocabSize: refVocab.size, length: {}, vocab: {}, depth: {}, distractor: {}, offCorpus: [] };

  // ---- 1. 文章長度 ----
  const officialLen = {};
  for (const p of official.papers) {
    for (const [key, sec] of Object.entries(p.sections)) {
      if (key === 'vocab') continue;
      for (const g of sec) {
        (officialLen[key] = officialLen[key] || []).push(g.wordCount);
      }
    }
  }
  const origLen = {};
  const seenGroup = new Set();
  for (const r of rows) {
    if (!r.group || seenGroup.has(r.group) || !r.passage) continue;
    seenGroup.add(r.group);
    const sec = SECTION_OF[r.kind];
    // 克漏字與共用選項題：填回正解後才算字數，和 build.js 的做法一致
    let text = r.passage;
    if (r.shared || r.kind === 'cloze' || r.kind === 'structure') {
      const grp = rows.filter(x => x.group === r.group).sort((a, b) => (a.blankNo || 0) - (b.blankNo || 0));
      text = r.passage.replace(/__(\d+)__/g, (_, n) => (grp[+n - 1] ? grp[+n - 1].answer : ''));
    }
    (origLen[sec] = origLen[sec] || []).push({ group: r.group, kind: r.kind, n: words(text).length, text });
  }
  for (const sec of new Set([...Object.keys(officialLen), ...Object.keys(origLen)])) {
    out.length[sec] = {
      official: stats(officialLen[sec] || []),
      original: stats((origLen[sec] || []).map(x => x.n))
    };
    const o = out.length[sec].official;
    if (o) {
      out.length[sec].outOfRange = (origLen[sec] || [])
        .filter(x => x.n < o.min || x.n > o.max)
        .map(x => ({ group: x.group, words: x.n, officialRange: [o.min, o.max] }));
    }
  }

  // ---- 2. 詞彙難度 ----
  function vocabProfile(text) {
    const ws = lower(text);
    if (!ws.length) return null;
    const types = new Set(ws);
    const off = [...types].filter(w => !refVocab.has(w));
    return {
      tokens: ws.length, types: types.size,
      ttr: +(types.size / ws.length).toFixed(3),
      meanLen: +(ws.reduce((a, w) => a + w.length, 0) / ws.length).toFixed(2),
      longRate: +(ws.filter(w => w.length >= 8).length / ws.length).toFixed(3),
      attested: +(1 - off.length / types.size).toFixed(3),
      offWords: off
    };
  }
  const officialProfiles = [];
  for (const p of official.papers) {
    for (const [key, sec] of Object.entries(p.sections)) {
      if (key === 'vocab') continue;
      for (const g of sec) if (g.passage) officialProfiles.push({ id: `${p.exam}-${p.year}-${key}`, section: key, ...vocabProfile(g.passage) });
    }
  }
  const origProfiles = [];
  for (const sec of Object.keys(origLen)) {
    for (const x of origLen[sec]) origProfiles.push({ id: x.group, section: sec, ...vocabProfile(x.text) });
  }
  for (const field of ['ttr', 'meanLen', 'longRate', 'attested']) {
    out.vocab[field] = {
      official: stats(officialProfiles.map(p => p[field])),
      original: stats(origProfiles.map(p => p[field]))
    };
  }
  // 真卷語料裡找不到的字：只當待確認清單
  const offCount = new Map();
  for (const p of origProfiles) for (const w of p.offWords) {
    if (!offCount.has(w)) offCount.set(w, []);
    offCount.get(w).push(p.id);
  }
  // 真卷語料只有 12 份，涵蓋不了所有合格字彙，所以 explained、afternoon 這種字
  // 落在語料外並不代表超綱。只有「語料外、而且字長 ≥9」的字才列為待確認。
  out.offCorpus = [...offCount.entries()]
    .map(([w, ids]) => ({ word: w, groups: ids.length, examples: ids.slice(0, 3) }))
    .sort((a, b) => b.groups - a.groups);
  out.offCorpusLong = out.offCorpus.filter(x => x.word.length >= 9);

  // ---- 3. 推論深度 ----
  const offDepth = {}, origDepth = {}, origByTag = {};
  for (const d of docs.filter(d => d.section === 'reading')) {
    const t = stemType(d.stem);
    offDepth[t] = (offDepth[t] || 0) + 1;
  }
  for (const r of rows.filter(r => r.kind === 'reading')) {
    const t = stemType(r.stem);
    origDepth[t] = (origDepth[t] || 0) + 1;
    const tt = tagType(r.tag);
    origByTag[tt] = (origByTag[tt] || 0) + 1;
  }
  const pct = o => { const s = Object.values(o).reduce((a, c) => a + c, 0) || 1; return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +(100 * v / s).toFixed(1)])); };
  out.depth = { officialStem: pct(offDepth), originalStem: pct(origDepth), originalTag: pct(origByTag),
    counts: { official: offDepth, original: origDepth } };

  // ---- 4. 干擾項設計 ----
  function optionProfile(options, keyIndex, passage) {
    const lens = options.map(o => String(o).length);
    const mean = lens.reduce((a, c) => a + c, 0) / lens.length;
    const sd = Math.sqrt(lens.reduce((a, c) => a + (c - mean) ** 2, 0) / lens.length);
    const keyLongest = lens[keyIndex] === Math.max(...lens);
    let overlapGap = null;
    if (passage) {
      const p = new Set(lower(passage));
      const ov = options.map(o => { const t = lower(o).filter(w => w.length > 3); return t.length ? t.filter(w => p.has(w)).length / t.length : 0; });
      const others = ov.filter((_, i) => i !== keyIndex);
      overlapGap = +(ov[keyIndex] - Math.max(...others)).toFixed(3);
    }
    return { spread: +(sd / (mean || 1)).toFixed(3), keyLongest, overlapGap };
  }
  // 真卷：需要答案才知道哪個是正解
  const examsSrc = fs.readFileSync('assets/past-exams-senior.js', 'utf8');
  const vm = require('node:vm'); const sb = {}; vm.createContext(sb);
  vm.runInContext(examsSrc + ';this.__x=pastSeniorExams;', sb);
  const answerOf = (exam, year, n) => {
    const e = sb.__x.find(x => x.exam === exam && x.year === year);
    if (!e) return null;
    const ch = e.answers[n - 1];
    return ch ? ch.charCodeAt(0) - 65 : null;
  };
  const offOpt = [], origOpt = [];
  for (const d of docs) {
    if (!d.options || d.options.length < 4 || d.section === 'wordfill' || d.section === 'structure') continue;
    const a = answerOf(d.exam, d.year, d.n);
    if (a === null || a >= d.options.length) continue;
    offOpt.push({ section: d.section, ...optionProfile(d.options, a, d.passage) });
  }
  for (const r of rows.filter(r => !r.shared)) {
    origOpt.push({ section: SECTION_OF[r.kind], kind: r.kind, id: r.id, ...optionProfile(r.options, r.ansIndex, r.passage) });
  }
  const rate = (arr, f) => +(100 * arr.filter(f).length / (arr.length || 1)).toFixed(1);
  out.distractor = {
    keyLongestRate: { official: rate(offOpt, x => x.keyLongest), original: rate(origOpt, x => x.keyLongest), chance: 25 },
    lengthSpread: { official: stats(offOpt.map(x => x.spread)), original: stats(origOpt.map(x => x.spread)) },
    keyOverlapGap: {
      official: stats(offOpt.filter(x => x.overlapGap !== null).map(x => x.overlapGap)),
      original: stats(origOpt.filter(x => x.overlapGap !== null).map(x => x.overlapGap))
    },
    byKind: Object.fromEntries([...new Set(origOpt.map(x => x.kind))].map(k => {
      const g = origOpt.filter(x => x.kind === k);
      return [k, { n: g.length, keyLongestRate: rate(g, x => x.keyLongest) }];
    }))
  };
  return out;
}

if (require.main === module) {
  const officialPath = process.argv[2];
  const res = main(officialPath);
  const f = (x) => x ? `n=${x.n} 中位數 ${x.median}（${x.min}–${x.max}）` : '—';

  console.log('基準詞表（真卷語料的字型數）：', res.refVocabSize, '\n');
  console.log('一、文章長度（英文字數，克漏字與共用選項題已填回正解）');
  for (const [sec, v] of Object.entries(res.length)) {
    console.log(`  ${sec.padEnd(11)} 真卷 ${f(v.official)}`);
    console.log(`  ${''.padEnd(11)} 原創 ${f(v.original)}` + (v.outOfRange && v.outOfRange.length ? `  ← 有 ${v.outOfRange.length} 篇落在真卷範圍外` : ''));
  }
  console.log('\n二、詞彙難度');
  for (const [k, v] of Object.entries(res.vocab)) {
    const name = { ttr: '型符比', meanLen: '平均字長', longRate: '長字(≥8)比率', attested: '真卷語料涵蓋率' }[k];
    console.log(`  ${name.padEnd(16)} 真卷 ${f(v.official)}｜原創 ${f(v.original)}`);
  }
  console.log(`  真卷語料找不到的字型：${res.offCorpus.length} 個，但多數只是 12 份卷沒用到（explained、afternoon 之類），不代表超綱。`);
  console.log(`  其中字長 ≥9、比較可能偏難的有 ${res.offCorpusLong.length} 個：`);
  console.log('   ', res.offCorpusLong.slice(0, 24).map(x => `${x.word}(${x.groups})`).join('、'));
  console.log('\n三、推論深度（閱讀測驗題幹分類，兩邊同一個分類器）');
  const keys = [...new Set([...Object.keys(res.depth.officialStem), ...Object.keys(res.depth.originalStem)])];
  console.log('  類型'.padEnd(12), '真卷%', ' 原創%', ' 原創考點標記%');
  for (const k of keys) {
    console.log('  ' + k.padEnd(12), String(res.depth.officialStem[k] ?? 0).padStart(5), String(res.depth.originalStem[k] ?? 0).padStart(6),
      String(res.depth.originalTag[k] ?? 0).padStart(10));
  }
  console.log('\n四、干擾項設計');
  const d = res.distractor;
  console.log(`  正解是最長選項的比率：真卷 ${d.keyLongestRate.official}%｜原創 ${d.keyLongestRate.original}%（隨機約 25%）`);
  console.log(`  選項長度離散度：真卷 ${f(d.lengthSpread.official)}｜原創 ${f(d.lengthSpread.original)}`);
  console.log(`  正解與最強干擾項的字面重疊差：真卷 ${f(d.keyOverlapGap.official)}｜原創 ${f(d.keyOverlapGap.original)}`);
  console.log('  依題型的正解最長比率：', Object.entries(d.byKind).map(([k, v]) => `${k} ${v.keyLongestRate}%`).join('、'));

  const ji = process.argv.indexOf('--json');
  if (ji >= 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(res, null, 1));
}

module.exports = { main, stemType, tagType };
