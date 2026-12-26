'use strict';
/*
 * 把官方真卷（已解析的 official.json）轉成跟 blind-review 同樣形狀的列，
 * 連同大考中心官方公布的答案字母（assets/past-exams-senior.js）一起，
 * 餵進同一套盲答流程——但這次不是審查，是拿已知正解反過來驗證盲答流程準不準。
 *
 *   node tools/audit/review-official.js --official <official.json> --dump-prompts out.jsonl
 *   node tools/audit/review-official.js --official <official.json> --reviewer openai [--limit N]
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadAnswerKeys(file) {
  const src = fs.readFileSync(file, 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(src + '\nthis.__out = pastSeniorExams;', sandbox);
  const list = sandbox.__out;
  const map = {};
  for (const e of list) map[`${e.exam}-${e.year}`] = e;
  return map;
}

function idx(letter) { return letter.toUpperCase().charCodeAt(0) - 65; }

// 建列：每一題（或共用池的每一格）一列，answerIdx 是已知官方正解在 options 裡的索引，
// blankNo 用原題號，因為真卷文章裡的空格就印著題號（例如 21），不是「第 1 格」。
// docId 對回 retrieve.js 的 officialDocs id，供 RAG 檢索時排除「拿自己當範例」。
function buildOfficialRows(official, answerKeys) {
  const rows = [];
  let skippedNoKey = 0;
  for (const p of official.papers) {
    const examKey = `${p.exam}-${p.year}`;
    const entry = answerKeys[examKey];
    if (!entry) { skippedNoKey++; continue; }
    const ans = entry.answers;

    (p.sections.vocab || []).forEach((it, i) => {
      const qn = i + 1;
      if (qn > ans.length) return;
      rows.push({
        id: `${examKey}-v${qn}`, kind: 'grammar', vol: null, passage: null, gloss: '',
        stem: it.stem, options: it.options, shared: false, blankNo: null,
        qn, answerIdx: idx(ans[qn - 1]), docId: `${examKey}-v${qn}`, examKey
      });
    });

    for (const g of (p.sections.cloze || [])) for (const it of (g.items || [])) {
      const qn = it.n;
      if (qn > ans.length) continue;
      rows.push({
        id: `${examKey}-c${qn}`, kind: 'cloze', vol: null, passage: g.passage, gloss: '',
        stem: it.stem || '', options: it.options, shared: false, blankNo: qn,
        qn, answerIdx: idx(ans[qn - 1]), docId: `${examKey}-c${qn}`, examKey
      });
    }

    for (const g of (p.sections.wordfill || [])) {
      const [start, end] = g.range;
      for (let qn = start; qn <= end; qn++) {
        if (qn > ans.length) continue;
        rows.push({
          id: `${examKey}-wf${qn}`, kind: 'wordfill', vol: null, passage: g.passage, gloss: '',
          stem: '', options: g.pool, shared: true, blankNo: qn,
          qn, answerIdx: idx(ans[qn - 1]), docId: `${examKey}-wordfill`, examKey
        });
      }
    }

    for (const g of (p.sections.structure || [])) {
      const [start, end] = g.range;
      for (let qn = start; qn <= end; qn++) {
        if (qn > ans.length) continue;
        rows.push({
          id: `${examKey}-st${qn}`, kind: 'sentencebank', vol: null, passage: g.passage, gloss: '',
          stem: '', options: g.pool, shared: true, blankNo: qn,
          qn, answerIdx: idx(ans[qn - 1]), docId: `${examKey}-structure`, examKey
        });
      }
    }

    for (const g of (p.sections.reading || [])) for (const it of (g.items || [])) {
      const qn = it.n;
      if (qn > ans.length) continue;
      rows.push({
        id: `${examKey}-r${qn}`, kind: 'reading', vol: null, passage: g.passage, gloss: '',
        stem: it.stem, options: it.options, shared: false, blankNo: null,
        qn, answerIdx: idx(ans[qn - 1]), docId: `${examKey}-r${qn}`, examKey
      });
    }
  }
  if (skippedNoKey) console.error(`沒有答案字串可對照，略過 ${skippedNoKey} 份試卷`);
  return rows;
}

const { REVIEWER, reviewSchema, SECTION_TO_OFFICIAL, normalize } = require('./blind-review');

function toOfficialPrompt(r, index, refs) {
  return {
    index,
    section: r.kind,
    book: r.examKey,
    stem: r.stem || '',
    passage: r.passage || '',
    gloss: '',
    sharedPool: r.shared,
    blankNo: r.blankNo ?? null,
    options: r.options,
    officialExamples: refs.map(h => ({ id: h.doc.id, stem: h.doc.stem || '', options: h.doc.options.slice(0, 12) }))
  };
}

function buildOfficialPrompts(rows, index, k = 3) {
  return rows.map((r, i) => {
    const section = SECTION_TO_OFFICIAL[r.kind];
    const query = [r.stem || '', r.passage || '', ...r.options].join(' ').slice(0, 1500);
    const refs = index.search(query, { k, filter: d => d.section === section && d.id !== r.docId });
    return { row: r, prompt: toOfficialPrompt(r, i, refs) };
  });
}

async function askBatch(ask, batch) {
  const res = await ask({
    instructions: REVIEWER,
    input: { items: batch.map(b => b.prompt) },
    schema: reviewSchema,
    schemaName: 'blind_audit_official'
  });
  if (!Array.isArray(res?.items) || res.items.length !== batch.length) throw new Error('審題未回傳全部題目');
  return batch.map((b, j) => ({ id: b.row.id, verdict: res.items[j] }));
}

async function run(prompts, ask, { checkpoint, resume = [] } = {}) {
  const out = [...resume];
  for (let i = 0; i < prompts.length; i += 5) {
    const batch = prompts.slice(i, i + 5);
    try {
      out.push(...await askBatch(ask, batch));
    } catch (e) {
      for (const b of batch) {
        try { out.push(...await askBatch(ask, [b])); }
        catch (e2) { out.push({ id: b.row.id, verdict: null, error: String(e2.message || e2) }); }
      }
    }
    if (checkpoint) fs.writeFileSync(checkpoint, out.map(x => JSON.stringify(x)).join('\n') + '\n');
  }
  return out;
}

function score(rows, judgments) {
  const byId = new Map(rows.map(r => [r.id, r]));
  const byKind = {};
  let correct = 0, total = 0, invalid = 0;
  const misses = [];
  for (const j of judgments) {
    const r = byId.get(j.id);
    if (!r) continue;
    const v = j.verdict;
    if (typeof v?.answer !== 'number') { invalid++; continue; }
    total++;
    const k = byKind[r.kind] || (byKind[r.kind] = { correct: 0, total: 0 });
    k.total++;
    if (v.answer === r.answerIdx) { correct++; k.correct++; }
    else misses.push({ id: r.id, kind: r.kind, qn: r.qn, official: r.answerIdx, blind: v.answer, unique: v.unique, reason: v.defenses?.[v.answer]?.reason });
  }
  return { total, correct, rate: total ? correct / total : 0, byKind, invalid, misses };
}

module.exports = { loadAnswerKeys, buildOfficialRows, buildOfficialPrompts, run, score };

if (require.main === module) {
  (async () => {
    const argv = process.argv.slice(2);
    const arg = name => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : null; };
    const officialPath = arg('--official') || path.join(process.env.HOME || '', 'corpus/official.json');
    const answersFile = arg('--answers') || path.join(__dirname, '..', '..', 'assets', 'past-exams-senior.js');
    const limit = +(arg('--limit') || 0);

    const official = JSON.parse(fs.readFileSync(officialPath, 'utf8'));
    const answerKeys = loadAnswerKeys(answersFile);
    let allRows = buildOfficialRows(official, answerKeys);
    if (limit) allRows = allRows.slice(0, limit);
    let rows = allRows;
    console.error(`建出 ${rows.length} 列官方真題（已知正解）`);

    const checkpointPath = arg('--checkpoint');
    let resume = [];
    if (checkpointPath && fs.existsSync(checkpointPath)) {
      resume = fs.readFileSync(checkpointPath, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
      const done = new Set(resume.map(r => r.id));
      rows = rows.filter(r => !done.has(r.id));
      console.error(`接續進度檔：已完成 ${resume.length} 題，剩下 ${rows.length} 題`);
    }

    const { load } = require('./retrieve');
    const { index } = load(officialPath);
    const prompts = buildOfficialPrompts(rows, index);

    const dump = arg('--dump-prompts');
    if (dump) {
      fs.writeFileSync(dump, prompts.map(p => JSON.stringify({ id: p.row.id, prompt: p.prompt })).join('\n') + '\n');
      console.log(`已寫出 ${prompts.length} 筆官方真題送審輸入到 ${dump}`);
      return;
    }

    const reviewer = arg('--reviewer') || 'file:';
    let judgments;
    if (reviewer === 'openai') {
      const key = process.env.OPENAI_API_KEY;
      if (!key) { console.error('缺 OPENAI_API_KEY'); process.exit(1); }
      const { makeModel } = require('../../server/model');
      const ask = makeModel({ key, name: process.env.OPENAI_MODEL || 'gpt-5.4-mini' });
      judgments = await run(prompts, ask, { checkpoint: checkpointPath, resume });
    } else if (reviewer.startsWith('file:')) {
      const file = reviewer.slice(5);
      if (!file || !fs.existsSync(file)) { console.error('請用 --reviewer file:<judgments.jsonl>'); process.exit(1); }
      judgments = fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
    } else { console.error('--reviewer 只接受 openai 或 file:<path>'); process.exit(1); }

    const res = score(allRows, judgments);
    console.log(`官方真題盲答命中率：${res.correct}/${res.total} = ${(res.rate * 100).toFixed(1)}%（格式有誤 ${res.invalid} 筆）`);
    for (const [k, v] of Object.entries(res.byKind)) console.log(`  ${k}: ${v.correct}/${v.total} = ${(100 * v.correct / v.total).toFixed(1)}%`);
    const out = arg('--json');
    if (out) fs.writeFileSync(out, JSON.stringify(res, null, 1));
  })().catch(e => { console.error(e.message); process.exit(1); });
}
