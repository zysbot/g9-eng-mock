#!/usr/bin/env node
/*
 * 把原創題庫攤平成一份可稽核的清單（明文，含正解與解說）。
 * 題號與 tools/build.js 完全一致，才能和既有錯題紀錄、測試對得上。
 *
 *   node tools/audit/extract-bank.js [輸出 JSON] [--stage junior|senior]
 *
 * 兩個學制都支援。這裡是「題號 → 作者原始正解」的單一真相來源：其他工具不要再
 * 自己走一次 content/*.js，否則就會重蹈 practiceKind 造成的索引對不齊問題
 * （作者寫成 phrase、build.js 依 practiceKind 歸到 grammar，兩邊陣列順序就不一樣）。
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

const STAGES = {
  junior: { prefix: 'v', vols: 6, single: ['phrase', 'grammar'], shared: false },
  senior: { prefix: 's', vols: 5, single: ['phrase', 'grammar'], shared: true }
};

function extract(stage = 'senior') {
  const cfg = STAGES[stage];
  if (!cfg) throw new Error(`未知的學制 ${stage}`);
  const rows = [];
  const shared = cfg.shared
    ? JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'senior-shared.json'), 'utf8'))
    : {};

  for (let v = 1; v <= cfg.vols; v++) {
    const src = require(path.join(ROOT, 'content', `${cfg.prefix}${v}.js`));

    cfg.single.forEach(kind => {
      (src[kind] || []).forEach((it, i) => {
        rows.push({
          id: `${cfg.prefix}${v}-${kind[0]}${i}`, vol: v, kind, stage,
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
            id: `${cfg.prefix}${v}-${kind[0]}${pi}-${i}`, vol: v, kind, stage, practiceKind: kind,
            group: `${cfg.prefix}${v}-${kind[0]}${pi}`, title: p.title, passage: p.passage,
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
          id: `${cfg.prefix}${v}-r${pi}-${i}`, vol: v, kind: 'reading', stage, practiceKind: 'reading',
          group: `${cfg.prefix}${v}-r${pi}`, title: p.title, passage: p.passage,
          stem: it.q, options: it.opts.slice(), ansIndex: it.ans,
          answer: it.opts[it.ans], why: it.why, tag: it.tag, shared: false
        });
      });
    });

    if (cfg.shared) for (const [kind, prefix] of [['wordfill', 'w'], ['sentencebank', 'b']]) {
      ((shared[String(v)] || {})[kind] || []).forEach((p, pi) => {
        const pool = [...p.items.map(x => x.answer), ...(p.distractors || [])];
        p.items.forEach((it, i) => {
          rows.push({
            id: `s${v}-${prefix}${pi}-${i}`, vol: v, kind, stage, practiceKind: kind,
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
  const si = process.argv.indexOf('--stage');
  const rows = extract(si >= 0 ? process.argv[si + 1] : 'senior');
  const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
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
