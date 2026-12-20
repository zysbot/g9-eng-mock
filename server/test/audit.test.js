'use strict';
/*
 * 題庫品質的 eval。
 *
 * 其餘 35 個測試檢查的是結構：題數、題號、洗牌、DOM、篇幅。它們不會因為某一題
 * 有兩個合理答案、或解說沒說明干擾項為何不成立而失敗。這一支負責那一面。
 *
 * 兩個原則：
 *   1. 偵測器自己也要被量。解說偵測器是正則，看不懂中文意譯，所以先用人工標註集
 *      量它的正確率；標註集在 tools/audit/evals/explain-gold.jsonl。
 *   2. 門檻用「只能變好」的棘輪寫法。現況不好，但不能更壞。
 *
 * 需要官方真卷純文字的測試會在語料不存在時跳過：官方試題受著作權保護，不放進 repo。
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const { extract } = require('../../tools/audit/extract-bank');
const { grade } = require('../../tools/audit/explain-quality');
const { scoreExplain } = require('../../tools/audit/evals/score');
const { validate, concernsOf } = require('../../tools/audit/blind-review');
const { analyze, groups } = require('../../tools/audit/matching');
const { traceTag, CUR } = require('../../tools/audit/tag-trace');

const CORPUS = process.env.OFFICIAL_CORPUS || path.join(process.env.HOME || '', 'corpus', 'official.json');
const hasCorpus = fs.existsSync(CORPUS);

test('稽核：題庫攤平後題數與編譯結果一致', () => {
  const rows = extract();
  assert.equal(rows.length, 1020);
  assert.equal(new Set(rows.map(r => r.id)).size, rows.length, '題號必須唯一');
  for (const r of rows) {
    assert.ok(r.options.includes(r.answer), `${r.id} 的正解必須在選項裡`);
    assert.equal(r.options[r.ansIndex], r.answer, `${r.id} 的 ansIndex 必須指向正解`);
  }
});

test('eval：解說偵測器對照人工標註的正確率不得低於 0.80', () => {
  const r = scoreExplain();
  assert.ok(r.n >= 30, `標註集至少要 30 題，現在 ${r.n}`);
  assert.ok(r.accuracy >= 0.80, `偵測器正確率 ${r.accuracy} 低於門檻 0.80`);
  assert.ok(r.precision >= 0.75 && r.recall >= 0.75,
    `precision ${r.precision}／recall ${r.recall} 其中一項低於 0.75`);
});

test('eval：解說兩項皆缺（既未證成正解也未排除他選）的題數不得增加', () => {
  const graded = extract().map(grade);
  const fail = graded.filter(g => g.level === 'fail');
  // 2026-12-20 量得 28 題。這個數字只能往下，不能往上。
  assert.ok(fail.length <= 28, `兩項皆缺 ${fail.length} 題，超過現況 28 題：${fail.slice(0, 8).map(f => f.id).join(' ')}`);
});

test('eval：已審題目的判決必須通過格式與原文逐字佐證檢查', () => {
  const file = path.join(__dirname, '..', '..', 'tools', 'audit', 'evals', 'uniqueness-gold.jsonl');
  const rows = new Map(extract().map(r => [r.id, r]));
  const lines = fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean);
  assert.ok(lines.length >= 12, '審查判決至少 12 筆');
  for (const line of lines) {
    const { id, verdict } = JSON.parse(line);
    const row = rows.get(id);
    assert.ok(row, `${id} 不在題庫裡`);
    const problems = validate(row, verdict);
    assert.deepEqual(problems, [], `${id} 的判決有問題：${problems.join('；')}`);
    // 每個非選答案的選項都要有辯護，而且辯護不能是空話
    for (const d of verdict.defenses) {
      assert.ok(d.bestCase && d.bestCase.length >= 10, `${id} 選項 ${d.option} 的辯護過短`);
      assert.ok(d.reason && d.reason.length >= 10, `${id} 選項 ${d.option} 缺少成立與否的理由`);
    }
  }
});

test('稽核：共用選項題型靠文法擋不住第二組答案，必須有語意層把關', () => {
  const rows = extract();
  const all = [...groups(rows).values()].map(analyze);
  assert.equal(all.length, 40, '文意選填 20 篇＋篇章結構 20 篇');
  // 詞性推定與作者解說衝突的格子要可見，但不該讓測試失敗：推定是啟發式。
  const disagreements = all.flatMap(a => a.posDisagreement);
  assert.ok(disagreements.length <= 4,
    `詞性推定與正解衝突 ${disagreements.length} 格，超過現況：${disagreements.map(d => d.id).join(' ')}`);
  // 這不是缺陷，是題型性質：真卷的文意選填也一樣，名詞彼此文法上都能互換。
  // 這個測試只是把「唯一性無法用規則證明」這件事固定下來，避免有人誤以為跑過規則就等於驗過。
  const grammarOnly = all.filter(a => a.alternatives === 0);
  assert.equal(grammarOnly.length, 0,
    '若有題組變成文法上即唯一，代表詞性推定或題型設計改了，要重新檢討語意層的必要性');
});

test('稽核：考點可追溯到大考評量重點，含糊標籤不得增加', () => {
  const rows = extract();
  const SECTION_OF = { phrase: 'vocab', grammar: 'vocab', cloze: 'cloze', wordfill: 'wordfill', structure: 'structure', sentencebank: 'structure', reading: 'reading' };
  const tags = new Map();
  for (const r of rows) {
    if (!tags.has(r.tag)) tags.set(r.tag, { kinds: new Set(), count: 0 });
    tags.get(r.tag).kinds.add(r.kind); tags.get(r.tag).count++;
  }
  let vague = 0;
  for (const [tag, info] of tags) {
    const bases = traceTag(tag, SECTION_OF[[...info.kinds][0]]);
    assert.ok(bases.some(b => b.type === 'section'), `${tag} 對不到任何大題`);
    if (!bases.some(b => b.type === 'skill' || b.type === 'grammar')) vague++;
  }
  // 2026-12-20 量得 26 個含糊標籤。
  assert.ok(vague <= 26, `含糊標籤 ${vague} 個，超過現況 26 個`);
});

test('稽核：四版共同深化文法清單的每一群都要有題，且假設語氣不得再變少', () => {
  const rows = extract();
  const SECTION_OF = { phrase: 'vocab', grammar: 'vocab', cloze: 'cloze', wordfill: 'wordfill', structure: 'structure', sentencebank: 'structure', reading: 'reading' };
  const perGroup = {};
  for (const r of rows) {
    for (const b of traceTag(r.tag, SECTION_OF[r.kind]).filter(b => b.type === 'grammar')) {
      perGroup[b.group] = (perGroup[b.group] || 0) + 1;
    }
  }
  for (const g of CUR.grammar) {
    assert.ok((perGroup[g.group] || 0) > 0, `共同深化清單的「${g.group}」在題庫裡沒有任何對應考點`);
  }
  // 假設語氣是國中完全沒教、學測必考的項目，目前只有 15 題，偏少但不能再少。
  assert.ok(perGroup['語氣'] >= 15, `假設語氣只剩 ${perGroup['語氣']} 題`);
  assert.ok(perGroup['名詞子句'] >= 6, `名詞子句只剩 ${perGroup['名詞子句']} 題`);
});

test('校準：正解不得更常是最長選項（真卷約 28%，隨機 25%）',
  { skip: !hasCorpus && '找不到官方真卷語料，跳過（設 OFFICIAL_CORPUS 指向純文字解析結果）' }, () => {
    const { main } = require('../../tools/audit/calibrate');
    const res = main(CORPUS);
    const r = res.distractor.keyLongestRate;
    assert.ok(r.official < 35, `真卷基準看起來不對：${r.official}%`);
    // 2026-12-20 量得 51.9%。真卷 27.9%。只能往真卷靠。
    assert.ok(r.original <= 52, `原創題的正解最長比率 ${r.original}%，比現況 52% 還差`);
  });

const VOCAB_LEVELS = process.env.CEEC_VOCAB_LEVELS || path.join(process.env.HOME || '', 'corpus', 'ceec-vocab-levels.json');
const hasVocabLevels = hasCorpus && fs.existsSync(VOCAB_LEVELS);

test('校準：原創題庫在官方第 1～6 級字表上的確認涵蓋率不得下降',
  { skip: !hasVocabLevels && '找不到大考中心詞彙分級表，跳過（設 CEEC_VOCAB_LEVELS 指向解析後的 JSON）' }, () => {
    const { run } = require('../../tools/audit/vocab-scope');
    const res = run(VOCAB_LEVELS, CORPUS);
    // 2026-12-19 量得（只有第4~6級表）：810／4263＝19.0%，低頻候選字 190 個。
    // 2026-12-20 補齊第1~3級後量得：3614／4279＝84.5%，低頻候選字降到 71 個。
    // 只能往更好改，不能退步到只有 4-6 級時的水準。
    assert.ok(res.confirmedInLevels456 >= 3614, `官方字表確認涵蓋從 3614 退步到 ${res.confirmedInLevels456}`);
    assert.ok(res.flaggedCount <= 71, `低頻候選字從 71 個增加到 ${res.flaggedCount}`);
  });

const ITEM_STATS = process.env.CEEC_ITEM_STATS || path.join(process.env.HOME || '', 'corpus', 'ceec-item-stats.json');
const hasItemStats = hasCorpus && fs.existsSync(ITEM_STATS);

test('真人作答統計：587 題真題必須逐題對得上官方答對率／選項分析',
  { skip: !hasItemStats && '找不到大考中心逐題作答統計，跳過（設 CEEC_ITEM_STATS）' }, () => {
    const { loadStats, join, baseline } = require('../../tools/audit/empirical');
    const { loadAnswerKeys, buildOfficialRows } = require('../../tools/audit/review-official');
    const official = JSON.parse(fs.readFileSync(CORPUS, 'utf8'));
    const rows = buildOfficialRows(official, loadAnswerKeys(path.join(__dirname, '..', '..', 'assets', 'past-exams-senior.js')));
    const { joined, missing } = join(rows, loadStats(ITEM_STATS));
    // 對不上就代表題號對照或語料解析壞掉了，這是整個第六節分析的地基。
    assert.equal(missing.length, 0, `有 ${missing.length} 題對不上官方統計：${missing.slice(0, 5)}`);
    assert.equal(joined.length, 587, `對上的題數從 587 變成 ${joined.length}`);
    // 真題整體答對率約 53%，偏離太多代表 join 錯位（接到別題的統計）。
    const all = baseline(joined)._all.P.mean;
    assert.ok(all > 50 && all < 56, `真題整體答對率 ${all}%，超出合理範圍，join 可能錯位`);
  });

test('校準：閱讀選文長度不得更偏離真卷區間',
  { skip: !hasCorpus && '找不到官方真卷語料，跳過' }, () => {
    const { main } = require('../../tools/audit/calibrate');
    const res = main(CORPUS);
    const reading = res.length.reading;
    assert.ok(reading.official.min >= 250, `真卷閱讀下限看起來不對：${reading.official.min}`);
    // 2026-12-20：原創中位數 217 字，真卷 273–374。只能往上。
    assert.ok(reading.original.median >= 217,
      `原創閱讀選文中位數 ${reading.original.median} 字，比現況 217 字更短（真卷 ${reading.official.min}–${reading.official.max}）`);
  });

test('稽核：高三閱讀題正解是最長選項的比率不得回升', () => {
  // 2026-12-20 改寫 116 題干擾項前是 176／240（73.3%），學生只挑最長的就能猜對大半；
  // 改寫後 60／240（25.0%），與真卷 27.9% 相近。只能往下，不能回到過去。
  const reading = extract().filter(r => r.kind === 'reading');
  const longest = reading.filter(r => {
    const lens = r.options.map(o => o.length);
    return lens[r.ansIndex] === Math.max(...lens);
  });
  assert.equal(reading.length, 240);
  assert.ok(longest.length <= 60, `正解最長 ${longest.length} 題，超過現況 60 題`);
});

test('稽核：高三篇章結構基礎與國中閱讀，正解是最長選項的比率不得回升', () => {
  // 2026-12-20 改寫干擾項前：篇章結構基礎 44／50（88%）、國中閱讀 128／324（39.5%）。
  // 改寫後：13／50（26%）、81／324（25%）。只能往下。
  const longest = rows => rows.filter(r => {
    const lens = r.options.map(o => o.length);
    return lens[r.ansIndex] === Math.max(...lens);
  }).length;
  const structure = extract('senior').filter(r => r.kind === 'structure');
  const juniorReading = extract('junior').filter(r => r.kind === 'reading');
  assert.equal(structure.length, 50);
  assert.equal(juniorReading.length, 324);
  assert.ok(longest(structure) <= 13, `篇章結構基礎正解最長 ${longest(structure)} 題，超過現況 13 題`);
  assert.ok(longest(juniorReading) <= 81, `國中閱讀正解最長 ${longest(juniorReading)} 題，超過現況 81 題`);
});
