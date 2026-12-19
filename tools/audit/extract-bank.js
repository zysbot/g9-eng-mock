#!/usr/bin/env node
/*
 * 把高三原創題庫攤平成一份可稽核的清單（明文，含正解與解說）。
 * 題號與 tools/build.js 完全一致，才能和既有錯題紀錄、測試對得上。
 *
 *   node tools/audit/extract-bank.js [輸出 JSON]
 *
 * 每一筆：
 *   { id, vol, kind, group, title, passage, stem, options[], ansIndex, answer, why, tag, shared }
 * shared 為 true 時 options 是整組共用的選字／插句池（文意選填、五選四篇章結構）。
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');

const SINGLE = ['phrase', 'grammar'];
const PASSAGE_BLANK = ['cloze', 'structure'];

function extract() {
  const rows = [];
  const shared = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'senior-shared.json'), 'utf8'));

  for (let v = 1; v <= 5; v++) {
    const src = require(path.join(ROOT, 'content', `s${v}.js`));

    SINGLE.forEach(kind => {
      (src[kind] || []).forEach((it, i) => {
        rows.push({
          id: `s${v}-${kind[0]}${i}`, vol: v, kind,
          practiceKind: it.practiceKind ?? kind,
          group: null, title: null, passage: null,
          stem: it.q, options: it.opts.slice(), ansIndex: it.ans,
          answer: it.opts[it.ans], why: it.why, tag: it.tag, shared: false
        });
      });
    });

    PASSAGE_BLANK.forEach(kind => {
      (src[kind] || []).forEach((p, pi) => {
        p.items.forEach((it, i) => {
          rows.push({
            id: `s${v}-${kind[0]}${pi}-${i}`, vol: v, kind, practiceKind: kind,
            group: `s${v}-${kind[0]}${pi}`, title: p.title, passage: p.passage,
            stem: it.q || null, options: it.opts.slice(), ansIndex: it.ans,
            answer: it.opts[it.ans], why: it.why, tag: it.tag, shared: false,
            blankNo: i + 1
          });
        });
      });
    });

    (src.reading || []).forEach((p, pi) => {
      p.items.forEach((it, i) => {
        rows.push({
          id: `s${v}-r${pi}-${i}`, vol: v, kind: 'reading', practiceKind: 'reading',
          group: `s${v}-r${pi}`, title: p.title, passage: p.passage,
          stem: it.q, options: it.opts.slice(), ansIndex: it.ans,
          answer: it.opts[it.ans], why: it.why, tag: it.tag, shared: false
        });
      });
    });

    for (const [kind, prefix] of [['wordfill', 'w'], ['sentencebank', 'b']]) {
      ((shared[String(v)] || {})[kind] || []).forEach((p, pi) => {
        const pool = [...p.items.map(x => x.answer), ...(p.distractors || [])];
        p.items.forEach((it, i) => {
          rows.push({
            id: `s${v}-${prefix}${pi}-${i}`, vol: v, kind, practiceKind: kind,
            group: `s${v}-${prefix}${pi}`, title: p.title, passage: p.passage,
            gloss: p.gloss || null,
            stem: null, options: pool.slice(), ansIndex: pool.indexOf(it.answer),
            answer: it.answer, why: it.why, tag: it.tag, shared: true,
            blankNo: i + 1
          });
        });
      });
    }
  }
  return rows;
}

if (require.main === module) {
  const rows = extract();
  const out = process.argv[2];
  if (out) fs.writeFileSync(out, JSON.stringify(rows, null, 1));
  const byKind = {};
  const byVol = {};
  for (const r of rows) {
    byKind[r.kind] = (byKind[r.kind] || 0) + 1;
    byVol[r.vol] = (byVol[r.vol] || 0) + 1;
  }
  console.log('合計', rows.length, '題');
  console.log('依題型', JSON.stringify(byKind));
  console.log('依冊次', JSON.stringify(byVol));
}

module.exports = { extract };
