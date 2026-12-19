#!/usr/bin/env node
/*
 * 檢索（RAG）：把官方真卷逐題與課綱／四版教材對照文件建成索引，供三件事使用——
 *   1. 盲答審題時，附上同大題的真題題例當對照（而不是讓模型憑空想像學測長什麼樣）
 *   2. 考點追溯：把每個考點標籤對回課綱與教材依據的段落
 *   3. 命題校準：替每道原創題找出最相近的真題，當難度與干擾項設計的錨點
 *
 *   node tools/audit/retrieve.js <official.json> <查詢字串> [--k 5] [--section reading]
 *
 * 用 BM25，沒有外部套件、不需要 API，結果可重現。官方試題本身不進 repo。
 */
const fs = require('fs');

const STOP = new Set(('a an the of to in on at for from by with as and or but not is are was were be been being do does did '
  + 'it its this that these those he she they we you i his her their our your my will would can could may might must '
  + 'have has had there then than so if when while which who whom whose what where why how all any some no more most '
  + 'following passage according about into out up down over under').split(' '));

function tok(s) {
  return (String(s).toLowerCase().match(/\b[a-z]+(?:['’-][a-z]+)*\b/g) || [])
    .filter(w => w.length > 2 && !STOP.has(w))
    .map(w => w.replace(/(ies)$/, 'y').replace(/(ed|ing|es|s)$/, ''));
}

class Bm25 {
  constructor(docs, { k1 = 1.5, b = 0.75 } = {}) {
    this.docs = docs;
    this.k1 = k1; this.b = b;
    this.tf = docs.map(d => {
      const m = new Map();
      for (const t of tok(d.text)) m.set(t, (m.get(t) || 0) + 1);
      return m;
    });
    this.len = this.tf.map(m => [...m.values()].reduce((a, c) => a + c, 0));
    this.avg = this.len.reduce((a, c) => a + c, 0) / (this.len.length || 1);
    this.df = new Map();
    for (const m of this.tf) for (const t of m.keys()) this.df.set(t, (this.df.get(t) || 0) + 1);
  }
  score(queryTokens, i) {
    const N = this.docs.length;
    let s = 0;
    for (const t of queryTokens) {
      const f = this.tf[i].get(t);
      if (!f) continue;
      const df = this.df.get(t) || 0;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      s += idf * (f * (this.k1 + 1)) / (f + this.k1 * (1 - this.b + this.b * this.len[i] / this.avg));
    }
    return s;
  }
  search(query, { k = 5, filter = null } = {}) {
    const q = tok(query);
    const out = [];
    for (let i = 0; i < this.docs.length; i++) {
      if (filter && !filter(this.docs[i])) continue;
      const s = this.score(q, i);
      if (s > 0) out.push({ doc: this.docs[i], score: s });
    }
    return out.sort((a, b) => b.score - a.score).slice(0, k);
  }
}

// 把解析後的官方試卷攤成可檢索的文件，一題一份。
function officialDocs(official) {
  const docs = [];
  for (const p of official.papers) {
    const tagPaper = `${p.exam}-${p.year}`;
    (p.sections.vocab || []).forEach((it, i) => docs.push({
      id: `${tagPaper}-v${i + 1}`, exam: p.exam, year: p.year, section: 'vocab', n: i + 1,
      stem: it.stem, options: it.options, passage: null,
      text: [it.stem, ...it.options].join(' ')
    }));
    for (const g of (p.sections.cloze || [])) (g.items || []).forEach(it => docs.push({
      id: `${tagPaper}-c${it.n}`, exam: p.exam, year: p.year, section: 'cloze', n: it.n,
      stem: it.stem, options: it.options, passage: g.passage,
      text: [g.passage, ...it.options].join(' ')
    }));
    for (const k of ['wordfill', 'structure']) for (const g of (p.sections[k] || [])) docs.push({
      id: `${tagPaper}-${k}`, exam: p.exam, year: p.year, section: k, n: g.range ? g.range[0] : null,
      stem: null, options: g.pool, passage: g.passage, blanks: g.blanks, wordCount: g.wordCount,
      text: [g.passage, ...g.pool].join(' ')
    });
    for (const g of (p.sections.reading || [])) (g.items || []).forEach(it => docs.push({
      id: `${tagPaper}-r${it.n}`, exam: p.exam, year: p.year, section: 'reading', n: it.n,
      stem: it.stem, options: it.options, passage: g.passage, wordCount: g.wordCount,
      text: [it.stem, ...it.options].join(' ')
    }));
  }
  return docs;
}

// 課綱／教材對照：依 Markdown 標題切段，供考點追溯引用。
function curriculumDocs(markdownFiles) {
  const docs = [];
  for (const file of markdownFiles) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    let heading = '(開頭)';
    let buf = [];
    const flush = () => {
      const body = buf.join('\n').trim();
      if (body) docs.push({ id: `${file}#${heading}`, source: file, heading, text: heading + '\n' + body });
      buf = [];
    };
    for (const line of text.split('\n')) {
      if (/^#{2,4}\s/.test(line)) { flush(); heading = line.replace(/^#+\s*/, '').trim(); }
      else buf.push(line);
    }
    flush();
  }
  return docs;
}

function load(officialPath) {
  const official = JSON.parse(fs.readFileSync(officialPath, 'utf8'));
  const docs = officialDocs(official);
  return { official, docs, index: new Bm25(docs) };
}

if (require.main === module) {
  const [officialPath, ...rest] = process.argv.slice(2);
  const query = rest.filter(a => !a.startsWith('--') && !/^\d+$/.test(a)).join(' ');
  const ki = rest.indexOf('--k');
  const si = rest.indexOf('--section');
  const k = ki >= 0 ? +rest[ki + 1] : 5;
  const section = si >= 0 ? rest[si + 1] : null;
  const { docs, index } = load(officialPath);
  console.log(`索引 ${docs.length} 筆官方題目`);
  for (const hit of index.search(query, { k, filter: section ? d => d.section === section : null })) {
    console.log(`\n[${hit.doc.id}] ${hit.doc.section} 分數 ${hit.score.toFixed(2)}`);
    if (hit.doc.stem) console.log('  Q: ' + hit.doc.stem.slice(0, 120));
    console.log('  選項: ' + JSON.stringify(hit.doc.options.slice(0, 6)));
  }
}

module.exports = { Bm25, tok, officialDocs, curriculumDocs, load };
