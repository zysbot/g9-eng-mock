#!/usr/bin/env node
/*
 * 盲答審題工具的校準：在花錢跑全庫之前，先用約 100 題量它會不會亂報、會不會漏報。
 *
 * 為什麼要這一步：2026-12-20 高三全量審題標了一大串，AI 複核 78 題的結果是 0 題成立。
 * 國中 983 題從來沒審過；直接全跑，若誤報率跟高三一樣高，結果清單沒法用，錢也白花。
 * 這支先用一小批「答案已知」的題目量出三個數字，再決定要不要跑全庫：
 *
 *   clean       題庫原題。高三取上一輪被模型標記、AI 複核後全部判定沒問題的題
 *               （對模型最難的乾淨題）；國中取各題型平均抽樣、目前沒有已知問題的題。
 *               → 誤報率：被標記的比率。越低越好。
 *   wrong-key   把答案鍵故意改成某個干擾項。審題者看不到答案鍵，
 *               所以這量的是「答案鍵真的錯了，工具抓不抓得到」。→ 抓到率。
 *   two-correct 把一個干擾項改寫成也說得通的答案（雙解）。→ 抓到率。
 *
 * 校準集在 tools/audit/evals/reviewer-calibration.jsonl，可用 --build 重建（不呼叫模型）。
 *
 *   node tools/audit/calibrate-reviewer.js --build
 *   node tools/audit/calibrate-reviewer.js --estimate
 *   node tools/audit/calibrate-reviewer.js --dump-prompts /tmp/cal-prompts.jsonl
 *   OPENAI_API_KEY=... node tools/audit/calibrate-reviewer.js --reviewer openai \
 *       --checkpoint cal-judgments.jsonl --json cal-report.json
 *   node tools/audit/calibrate-reviewer.js --reviewer file:cal-judgments.jsonl
 */
const fs = require('fs');
const path = require('path');
const { extract } = require('./extract-bank');
const { buildPrompts, classify, validate, reviewerFor, run, report } = require('./blind-review');

const SET_FILE = path.join(__dirname, 'evals', 'reviewer-calibration.jsonl');
const PRIORITY = path.join(__dirname, 'reports', 'priority-review-2026-12-20.json');

// 雙解種子：人工寫的，每一個替換後的選項放回題目裡都說得通。
// from 是被換掉的原選項文字，題庫若改過這題，--build 與執行時都會停下來。
const TWO_CORRECT = [
  { id: 'v1-g19', option: 3, from: 'nine twenty', to: '10:00', why: '9:40 加二十分鐘就是 10:00，和 ten o’clock 同義' },
  { id: 'v1-g21', option: 2, from: 'When', to: 'What', why: 'What is the man? 問職業，答句「是新美術老師」也接得上' },
  { id: 'v1-g23', option: 3, from: 'Monday', to: 'the day after Wednesday', why: '週三的隔天就是週四' },
  { id: 'v3-r1-0', option: 2, from: 'From nine to ten in the morning.', to: 'During the first hour of his work.', why: '文中說第一個小時最忙，和六點到七點同義' },
  { id: 'v6-r7-1', option: 3, from: 'More people finished the free tour.', to: 'The same number of people stayed to the end of each tour.', why: '兩場最後都是 20 人' },
  { id: 's1-g0', option: 2, from: 'lives', to: 'has been living', why: 'since 子句搭現在完成進行式同樣成立' },
  { id: 's4-g2', option: 1, from: 'which it', to: 'which', why: '分裂句強調事物時 which 也可接受' },
  { id: 's3-g5', option: 1, from: 'must submit', to: 'have to be submitted', why: '被動語態，和 must be submitted 同義' },
  { id: 's2-r2-0', option: 3, from: 'The museum provided a single kind of guide throughout.', to: 'The two groups of visitors may not have been alike to begin with.', why: '正解的改寫' },
  { id: 's1-r5-1', option: 3, from: 'To avoid taking multiple temperature readings.', to: 'To keep the type of ground from affecting the results.', why: '正解的改寫' }
];

const stageOf = id => (id.startsWith('s') ? 'senior' : 'junior');

// 依題號排序後等距抽樣：同一份題庫每次抽到的題目都一樣。
function spread(list, n) {
  if (list.length <= n) return list.slice();
  const step = list.length / n;
  return Array.from({ length: n }, (_, i) => list[Math.floor(i * step)]);
}

function buildSet() {
  const junior = extract('junior');
  const senior = extract('senior');
  const rows = new Map([...junior, ...senior].map(r => [r.id, r]));
  const used = new Set(TWO_CORRECT.map(s => s.id));
  const cases = [];
  const add = c => { used.add(c.id); cases.push(c); };

  // 高三乾淨題：上一輪模型標記、AI 複核 0 題成立的兩份清單，各取 20 題。
  const pr = JSON.parse(fs.readFileSync(PRIORITY, 'utf8'));
  const hard = [
    ...spread(pr['盲答與庫內答案不同_模型自認唯一'].map(x => x.id), 20),
    ...spread(pr['審題者認為不唯一'].map(x => x.id), 20)
  ];
  for (const id of hard) if (rows.has(id) && !used.has(id)) add({ id, type: 'clean', origin: '上一輪誤報、AI 複核無誤' });

  // 國中乾淨題：各題型等距抽樣。這些沒有逐題人工複核過，被標記的仍要人看。
  const quota = { phrase: 7, grammar: 6, cloze: 8, reading: 9 };
  for (const [kind, n] of Object.entries(quota)) {
    const pool = junior.filter(r => r.kind === kind && !used.has(r.id));
    for (const r of spread(pool, n)) add({ id: r.id, type: 'clean', origin: '國中抽樣，尚未人工複核' });
  }

  // 錯誤答案鍵：國中、高三各 10 題，答案鍵改成下一個選項。
  for (const [list, n] of [[junior, 10], [senior, 10]]) {
    const pool = list.filter(r => !used.has(r.id) && r.kind !== 'wordfill' && r.kind !== 'sentencebank');
    for (const r of spread(pool.slice(7), n)) {
      add({ id: r.id, type: 'wrong-key', seedKey: (r.ansIndex + 1) % r.options.length, trueKey: r.ansIndex });
    }
  }

  for (const s of TWO_CORRECT) {
    const r = rows.get(s.id);
    if (!r) throw new Error(`雙解種子 ${s.id} 不在題庫`);
    if (r.options[s.option] !== s.from) throw new Error(`雙解種子 ${s.id} 的選項 ${s.option} 已改成「${r.options[s.option]}」，請更新種子`);
    if (s.option === r.ansIndex) throw new Error(`雙解種子 ${s.id} 換到的是正解`);
    cases.push({ id: s.id, type: 'two-correct', option: s.option, from: s.from, to: s.to, why: s.why });
  }
  return cases.map((c, i) => ({ case: `cal-${String(i + 1).padStart(3, '0')}`, stage: stageOf(c.id), ...c }));
}

function loadSet(file = SET_FILE) {
  return fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
}

// 校準案例 → 送審用的題目列。id 換成案例編號，送出的內容裡本來就沒有 id、答案與解說。
function materialize(cases) {
  const rows = new Map([...extract('junior'), ...extract('senior')].map(r => [r.id, r]));
  return cases.map(c => {
    const r = rows.get(c.id);
    if (!r) throw new Error(`${c.case}：題號 ${c.id} 不在題庫`);
    const row = { ...r, options: r.options.slice(), id: c.case, source: c.id };
    if (c.type === 'wrong-key') {
      if (r.ansIndex !== c.trueKey) throw new Error(`${c.case}：${c.id} 的答案已變動，請 --build 重建校準集`);
      row.ansIndex = c.seedKey;
      row.answer = r.options[c.seedKey];
    }
    if (c.type === 'two-correct') {
      if (r.options[c.option] !== c.from) throw new Error(`${c.case}：${c.id} 的選項已變動，請更新雙解種子`);
      row.options[c.option] = c.to;
    }
    return row;
  });
}

// 一筆判決算不算「抓到」。直接看模型的原始判決，不經過 report() 的矛盾分流，
// 這樣自相矛盾的比率可以另外算，不會混進抓到率。
function scoreCase(c, row, v) {
  if (!v) return { status: 'error' };
  const problems = validate(row, v);
  const contradicted = problems.some(p => /自我矛盾|仍宣稱唯一/.test(p));
  const holds = new Set((v.defenses || []).filter(d => d.holds).map(d => d.option));
  if (c.type === 'clean') {
    const flags = classify(row, v);
    return { status: flags.length ? 'false-alarm' : 'ok', flags, contradicted, wrongAnswer: v.answer !== row.ansIndex };
  }
  if (c.type === 'wrong-key') {
    // 抓到＝盲答和（被改壞的）答案鍵不同；答出原本的正解另記。
    return { status: v.answer !== row.ansIndex ? 'caught' : 'missed', foundTrueKey: v.answer === c.trueKey, contradicted };
  }
  const caught = !v.unique || holds.has(c.option) || v.answer === c.option;
  return { status: caught ? 'caught' : 'missed', contradicted };
}

function summarize(cases, rows, judgments) {
  const byCase = new Map(judgments.map(j => [j.id, j]));
  const rowOf = new Map(rows.map(r => [r.id, r]));
  const groups = {};
  const details = [];
  for (const c of cases) {
    const j = byCase.get(c.case);
    const s = j ? scoreCase(c, rowOf.get(c.case), j.verdict) : { status: 'not-run' };
    details.push({ case: c.case, id: c.id, stage: c.stage, type: c.type, ...s });
    const key = `${c.stage}/${c.type}`;
    const g = groups[key] = groups[key] || { n: 0, ok: 0, 'false-alarm': 0, caught: 0, missed: 0, error: 0, 'not-run': 0, contradicted: 0 };
    g.n++; g[s.status]++; if (s.contradicted) g.contradicted++;
  }
  // 依現行 report() 規則（矛盾判決不算唯一性旗標）重算一次乾淨題的誤報，跟全庫報告的口徑一致。
  const ran = judgments.filter(j => rowOf.has(j.id));
  const rep = report(rows.filter(r => cases.find(c => c.case === r.id && c.type === 'clean')), ran);
  return { groups, details, cleanFlaggedUnderReportRules: rep.flagged.map(f => ({ case: f.id, flags: f.flags })) };
}

function printSummary(sum) {
  const pct = (a, b) => (b ? (100 * a / b).toFixed(0) + '%' : '—');
  console.log('組別'.padEnd(22), '題數  結果');
  for (const [k, g] of Object.entries(sum.groups)) {
    const done = g.n - g['not-run'] - g.error;
    const line = k.endsWith('/clean')
      ? `誤報 ${g['false-alarm']}/${done}（${pct(g['false-alarm'], done)}）`
      : `抓到 ${g.caught}/${done}（${pct(g.caught, done)}）`;
    console.log(k.padEnd(24), String(g.n).padStart(3), ' ', line,
      g.contradicted ? `｜自相矛盾 ${g.contradicted}` : '', g.error ? `｜失敗 ${g.error}` : '', g['not-run'] ? `｜未跑 ${g['not-run']}` : '');
  }
  console.log(`\n依現行報告規則（自相矛盾的判決不算唯一性旗標），乾淨題仍被標記 ${sum.cleanFlaggedUnderReportRules.length} 題`);
  for (const d of sum.details.filter(d => d.status === 'false-alarm' || d.status === 'missed')) {
    console.log(`  [${d.status === 'missed' ? '漏報' : '誤報'}] ${d.case} ${d.id} ${d.type}${d.flags ? ' → ' + d.flags.join('；') : ''}`);
  }
}

// 用量估算：只數字元，不呼叫模型。中英混合約 3.5 字元一個 token，是粗估。
function estimate(rows, batchSize = 5) {
  const prompts = [];
  for (const stage of ['junior', 'senior']) {
    const part = rows.filter(r => stageOf(r.source || r.id) === stage);
    if (part.length) prompts.push({ stage, list: buildPrompts(part, null, 3, stage) });
  }
  let input = 0, batches = 0;
  for (const { stage, list } of prompts) {
    const inst = reviewerFor(stage).length;
    for (let i = 0; i < list.length; i += batchSize) {
      batches++;
      input += inst + JSON.stringify({ items: list.slice(i, i + batchSize).map(p => p.prompt) }).length;
    }
  }
  const items = rows.length;
  return {
    items, batches,
    inputTokens: Math.round(input / 3.5),
    // 每題判決含三個干擾項辯護，實測約 350–600 個輸出 token；推理 token 另計，粗估同量。
    outputTokens: [items * 350, items * 600],
    reasoningTokens: [items * 300, items * 700]
  };
}

if (require.main === module) {
  (async () => {
    const argv = process.argv.slice(2);
    const arg = name => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : null; };
    if (argv.includes('--build')) {
      const set = buildSet();
      fs.writeFileSync(SET_FILE, set.map(c => JSON.stringify(c)).join('\n') + '\n');
      const count = {};
      for (const c of set) count[`${c.stage}/${c.type}`] = (count[`${c.stage}/${c.type}`] || 0) + 1;
      console.log(`已寫出 ${set.length} 題到 ${path.relative(process.cwd(), SET_FILE)}`, JSON.stringify(count));
      return;
    }
    const cases = loadSet(arg('--set') || SET_FILE);
    const rows = materialize(cases);

    if (argv.includes('--estimate')) {
      const e = estimate(rows);
      console.log(`校準集 ${e.items} 題，${e.batches} 次呼叫；輸入約 ${(e.inputTokens / 1e3).toFixed(0)}K token，` +
        `輸出約 ${e.outputTokens.map(x => (x / 1e3).toFixed(0)).join('–')}K，推理約 ${e.reasoningTokens.map(x => (x / 1e3).toFixed(0)).join('–')}K（粗估）`);
      const juniorAll = extract('junior').map(r => ({ ...r, source: r.id }));
      const j = estimate(juniorAll);
      console.log(`國中全庫 ${j.items} 題，${j.batches} 次呼叫；輸入約 ${(j.inputTokens / 1e3).toFixed(0)}K token，` +
        `輸出約 ${j.outputTokens.map(x => (x / 1e3).toFixed(0)).join('–')}K，推理約 ${j.reasoningTokens.map(x => (x / 1e3).toFixed(0)).join('–')}K（粗估）`);
      return;
    }

    const dump = arg('--dump-prompts');
    const byStage = ['junior', 'senior'].map(stage => ({ stage, rows: rows.filter(r => stageOf(r.source) === stage) }));
    if (dump) {
      const lines = byStage.flatMap(({ stage, rows: rs }) => buildPrompts(rs, null, 3, stage)
        .map(p => JSON.stringify({ id: p.row.id, stage, order: p.order, prompt: p.prompt })));
      fs.writeFileSync(dump, lines.join('\n') + '\n');
      console.log(`已寫出 ${lines.length} 筆送審輸入到 ${dump}（不含答案、解說、原題號）`);
      return;
    }

    const reviewer = arg('--reviewer') || '';
    const checkpoint = arg('--checkpoint');
    let judgments = [];
    if (reviewer === 'openai') {
      const key = process.env.OPENAI_API_KEY;
      if (!key) { console.error('缺 OPENAI_API_KEY'); process.exit(1); }
      const { makeModel } = require('../../server/model');
      const ask = makeModel({ key, name: process.env.OPENAI_MODEL || 'gpt-5.4-mini' });
      let resume = checkpoint && fs.existsSync(checkpoint)
        ? fs.readFileSync(checkpoint, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
      // 校準不附真卷題例：國中沒有語料，高三也拿掉，兩邊條件一致，量到的才是同一件事。
      for (const { stage, rows: rs } of byStage) {
        const done = new Set(resume.map(x => x.id));
        const prompts = buildPrompts(rs.filter(r => !done.has(r.id)), null, 3, stage);
        if (prompts.length) resume = await run(prompts, ask, { checkpoint, resume, stage });
      }
      judgments = resume;
    } else if (reviewer.startsWith('file:')) {
      judgments = fs.readFileSync(reviewer.slice(5), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
    } else {
      console.error('請指定 --build、--estimate、--dump-prompts，或 --reviewer openai／file:<判決檔>');
      process.exit(1);
    }
    const sum = summarize(cases, rows, judgments);
    printSummary(sum);
    const out = arg('--json');
    if (out) fs.writeFileSync(out, JSON.stringify(sum, null, 1));
  })().catch(e => { console.error(e.message); process.exit(1); });
}

module.exports = { buildSet, loadSet, materialize, scoreCase, summarize, estimate, TWO_CORRECT };
