#!/usr/bin/env node
'use strict';
// 用大考中心《工作報告》附錄的真實作答統計（答對率 P、鑑別度 D、選項分析）
// 來檢驗三件事：
//   1. 真題難度基準線——各題型的 P／D 實際長什麼樣子，原創題該對齊什麼。
//   2. 盲答模型 vs 真人——模型答錯的題，真人是不是也答錯？在高 P 題上答錯是語料解析警訊。
//   3. 干擾項辯護 vs 真實選答——模型說「這個干擾項站得住腳」的，學生是不是真的會選？
//      這一項直接驗證「唯一正解檢驗」這套方法本身有沒有測到東西。
// 統計檔是大考中心資料，與真卷原文同樣政策：放在 repo 之外。
const fs = require('fs');
const path = require('path');

const STATS = process.env.CEEC_ITEM_STATS
  || path.join(process.env.HOME || '', 'corpus', 'ceec-item-stats.json');

// ast-104 → 指考/104；gsat-111 → 學測/111
function ceecKey(examKey) {
  const [tag, year] = examKey.split('-');
  const exam = tag === 'ast' ? '指考' : tag === 'gsat' ? '學測' : null;
  return exam ? `${exam}-${year}` : null;
}

function loadStats(file) {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const byItem = new Map();
  for (const s of raw.stats) {
    if (String(s.題號).startsWith('*')) continue;   // 複選／組合題，語料裡沒有
    byItem.set(`${s.考試}-${s.年度}-${s.題號}`, s);
  }
  const byOpt = new Map();
  for (const o of raw.options) {
    if (String(o.題號).startsWith('*')) continue;
    const k = `${o.考試}-${o.年度}-${o.題號}`;
    if (!byOpt.has(k)) byOpt.set(k, {});
    byOpt.get(k)[o.組別] = o;
  }
  return { byItem, byOpt, meta: { source: raw.source, coverage: raw.coverage } };
}

// 把一列選項分析（未答 + opt1..opt12）變成陣列，null 砍掉
function optRow(o) {
  if (!o) return null;
  const v = [];
  for (let i = 1; i <= 12; i++) {
    const x = o[`opt${i}`];
    if (x === null || x === undefined) break;
    v.push(x);
  }
  return { blank: o.未答 ?? 0, picks: v, keyIdx: String(o.正解索引 ?? '').split(',').map(Number) };
}

function join(rows, { byItem, byOpt }) {
  const out = [];
  const missing = [];
  for (const r of rows) {
    const base = ceecKey(r.examKey);
    const k = base && `${base}-${r.qn}`;
    const s = k && byItem.get(k);
    if (!s) { missing.push(r.id); continue; }
    const o = byOpt.get(k) || {};
    out.push({
      ...r,
      P: s.P, D: s.D, Ph: s.Ph, Pl: s.Pl,
      optT: optRow(o.T), optH: optRow(o.H), optL: optRow(o.L),
    });
  }
  return { joined: out, missing };
}

const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const r1 = x => x === null ? null : Math.round(x * 10) / 10;

function quantiles(a) {
  const v = [...a].sort((x, y) => x - y);
  const at = q => v[Math.min(v.length - 1, Math.floor(q * v.length))];
  return { min: v[0], p25: at(0.25), median: at(0.5), p75: at(0.75), max: v[v.length - 1] };
}

// 1. 真題難度基準線
function baseline(joined) {
  const byKind = {};
  for (const r of joined) {
    (byKind[r.kind] ||= []).push(r);
  }
  const out = {};
  for (const [kind, rs] of Object.entries(byKind)) {
    const P = rs.map(r => r.P), D = rs.map(r => r.D).filter(x => typeof x === 'number');
    out[kind] = {
      n: rs.length,
      P: { mean: r1(mean(P)), ...quantiles(P) },
      D: { mean: r1(mean(D)), ...quantiles(D) },
      // 大考中心慣例：D < 20 鑑別度偏低，P < 30 偏難、P > 80 偏易
      lowD: rs.filter(r => r.D < 20).length,
      veryHard: rs.filter(r => r.P < 30).length,
      veryEasy: rs.filter(r => r.P > 80).length,
    };
  }
  const allP = joined.map(r => r.P);
  out._all = { n: joined.length, P: { mean: r1(mean(allP)), ...quantiles(allP) } };
  return out;
}

// 2. 盲答模型 vs 真人答對率
function modelVsHuman(joined, judgments) {
  const verdict = new Map(judgments.filter(j => j.verdict).map(j => [j.id, j.verdict]));
  const scored = joined.filter(r => verdict.has(r.id))
    .map(r => ({ ...r, hit: verdict.get(r.id).answer === r.answerIdx, v: verdict.get(r.id) }));
  if (!scored.length) return { reviewed: 0 };

  const buckets = [[0, 30], [30, 50], [50, 70], [70, 85], [85, 101]];
  const byP = buckets.map(([lo, hi]) => {
    const rs = scored.filter(r => r.P >= lo && r.P < hi);
    return { range: `P ${lo}-${hi === 101 ? 100 : hi - 1}`, n: rs.length,
             modelHit: rs.length ? r1(100 * rs.filter(r => r.hit).length / rs.length) : null,
             humanP: r1(mean(rs.map(r => r.P))) };
  });

  const misses = scored.filter(r => !r.hit);
  // 真人覺得簡單、模型卻答錯 → 語料解析／答案對照的警訊，不是「題目難」
  const suspectParse = misses.filter(r => r.P >= 70)
    .map(r => ({ id: r.id, kind: r.kind, qn: r.qn, P: r.P, D: r.D,
                 官方正解: r.answerIdx, 模型選: r.v.answer,
                 模型自稱唯一: r.v.unique,
                 真人選該選項比率: r.optT ? r.optT.picks[r.v.answer] : null }));
  return {
    reviewed: scored.length,
    overallHit: r1(100 * scored.filter(r => r.hit).length / scored.length),
    命中率_依真人答對率分層: byP,
    模型答錯_真人答對率平均: r1(mean(misses.map(r => r.P))),
    模型答對_真人答對率平均: r1(mean(scored.filter(r => r.hit).map(r => r.P))),
    高P卻答錯_需人工覆核: suspectParse,
  };
}

// 3. 干擾項辯護 vs 真實選答率 —— 驗證「唯一正解檢驗」這套方法
function defenseVsReal(joined, judgments) {
  const verdict = new Map(judgments.filter(j => j.verdict).map(j => [j.id, j.verdict]));
  const holds = [], falls = [];
  const pairs = [];
  for (const r of joined) {
    const v = verdict.get(r.id);
    if (!v || !r.optT || !Array.isArray(v.defenses)) continue;
    for (const d of v.defenses) {
      const i = d.option;
      if (i === r.answerIdx) continue;              // 只看干擾項
      const pick = r.optT.picks[i];
      if (typeof pick !== 'number') continue;
      (d.holds ? holds : falls).push(pick);
      pairs.push({ id: r.id, option: i, holds: !!d.holds, pick });
    }
  }
  if (!pairs.length) return { distractors: 0 };

  // 方法有沒有測到東西：隨機抽一個 holds 與一個 falls，holds 被選比率較高的機率（AUC）
  let win = 0, tie = 0;
  for (const h of holds) for (const f of falls) { if (h > f) win++; else if (h === f) tie++; }
  const auc = holds.length && falls.length
    ? r1(100 * (win + tie / 2) / (holds.length * falls.length)) : null;

  return {
    distractors: pairs.length,
    辯護成立_n: holds.length,
    辯護成立_真人選答率平均: r1(mean(holds)),
    辯護不成立_n: falls.length,
    辯護不成立_真人選答率平均: r1(mean(falls)),
    AUC: auc,   // 50 = 跟亂猜一樣；越高代表模型的「站得住腳」判斷越能預測真人會被騙
    最會騙人的干擾項_模型卻說不成立: pairs.filter(p => !p.holds && p.pick >= 25)
      .sort((a, b) => b.pick - a.pick).slice(0, 15),
  };
}

// 4. 真題本身的瑕疵：鑑別度過低，或干擾項在高分組贏過正解
function suspectOfficial(joined) {
  const lowD = joined.filter(r => typeof r.D === 'number' && r.D < 20)
    .sort((a, b) => a.D - b.D)
    .map(r => ({ id: r.id, kind: r.kind, qn: r.qn, P: r.P, D: r.D }));
  const highGroupTrap = [];
  for (const r of joined) {
    if (!r.optH) continue;
    const keyPick = r.optH.picks[r.answerIdx];
    if (typeof keyPick !== 'number') continue;
    r.optH.picks.forEach((p, i) => {
      if (i !== r.answerIdx && p >= keyPick) {
        highGroupTrap.push({ id: r.id, kind: r.kind, qn: r.qn, P: r.P, D: r.D,
                             正解高分組: keyPick, 干擾項: i, 干擾項高分組: p });
      }
    });
  }
  return { 低鑑別度_D小於20: lowD, 高分組被干擾項贏過: highGroupTrap };
}

// 5. 模型難度標籤的校準：easy/medium/hard 各自對應的真實答對率
function difficultyCalibration(joined, judgments) {
  const verdict = new Map(judgments.filter(j => j.verdict).map(j => [j.id, j.verdict]));
  const byLabel = {};
  for (const r of joined) {
    const v = verdict.get(r.id);
    if (!v || !v.difficulty) continue;
    (byLabel[v.difficulty] ||= []).push(r.P);
  }
  const out = {};
  for (const [k, ps] of Object.entries(byLabel)) {
    out[k] = { n: ps.length, 真實答對率平均: r1(mean(ps)), ...quantiles(ps) };
  }
  return out;
}

function run({ officialPath, answersFile, statsFile, judgmentsFile }) {
  const { loadAnswerKeys, buildOfficialRows } = require('./review-official');
  const official = JSON.parse(fs.readFileSync(officialPath, 'utf8'));
  const rows = buildOfficialRows(official, loadAnswerKeys(answersFile));
  const stats = loadStats(statsFile);
  const { joined, missing } = join(rows, stats);

  const judgments = judgmentsFile && fs.existsSync(judgmentsFile)
    ? fs.readFileSync(judgmentsFile, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l))
    : [];

  return {
    source: stats.meta,
    對上的題數: joined.length,
    對不上的題: missing,
    真題難度基準線: baseline(joined),
    模型盲答vs真人: modelVsHuman(joined, judgments),
    干擾項辯護vs真實選答: defenseVsReal(joined, judgments),
    真題本身可疑處: suspectOfficial(joined),
    模型難度標籤校準: difficultyCalibration(joined, judgments),
  };
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const arg = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  const res = run({
    officialPath: arg('--official') || path.join(process.env.HOME || '', 'corpus/official.json'),
    answersFile: arg('--answers') || path.join(__dirname, '..', '..', 'assets', 'past-exams-senior.js'),
    statsFile: arg('--stats') || STATS,
    judgmentsFile: arg('--judgments'),
  });
  const out = arg('--json');
  if (out) { fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log(`已寫出 ${out}`); }
  else console.log(JSON.stringify(res, null, 1));
}

module.exports = { loadStats, ceecKey, join, baseline, modelVsHuman, defenseVsReal, suspectOfficial, difficultyCalibration, run };
