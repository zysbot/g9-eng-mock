#!/usr/bin/env node
'use strict';
// 用 587 題真題的「真人答對率」當標籤，擬合一個難度預測器，再套到 1020 題原創題。
//
// 動機：empirical.js 證明了模型自評的 easy/medium/hard 跟真實答對率無關
// （easy 54.8% vs medium 54.3%）。模型判的是「對模型而言難不難」。
// 所以改用可測量的特徵（題型、長度、詞彙級數、選項落差）去迴歸真人答對率。
//
// 誠實標準：用 5-fold 交叉驗證報告「樣本外」表現，並且一定要跟兩個笨基準比——
// 全體平均、各題型平均。贏不過笨基準就等於沒有預測力，要照實說。
const fs = require('fs');
const path = require('path');

const KIND_MAP = {                     // 原創題庫 → 真題題型
  phrase: 'grammar', grammar: 'grammar', cloze: 'cloze',
  structure: 'sentencebank', sentencebank: 'sentencebank',
  reading: 'reading', wordfill: 'wordfill',
};
const KINDS = ['grammar', 'cloze', 'wordfill', 'sentencebank', 'reading'];

const words = s => String(s || '').toLowerCase().match(/[a-z][a-z'-]*/g) || [];
const wc = s => words(s).length;

function normalize(r) {
  return {
    id: r.id,
    kind: KIND_MAP[r.kind] || r.kind,
    passage: r.passage || '',
    stem: r.stem || '',
    options: r.options || [],
    answerIdx: typeof r.answerIdx === 'number' ? r.answerIdx : r.ansIndex,
  };
}

// 特徵：刻意控制在十來個，587 筆樣本撐不起更多維度
function featurize(n, levelOf, lookup, corpusVocab) {
  const optW = n.options.map(wc);
  const keyW = optW[n.answerIdx] ?? 0;
  const maxW = Math.max(...optW, 0), minW = Math.min(...optW, 0);
  const allOptWords = n.options.flatMap(words);
  const keyWords = words(n.options[n.answerIdx] || '');
  const bodyWords = words(n.passage + ' ' + n.stem);

  const lv = w => lookup(levelOf, w) || 0;              // 0 = 不在第 4~6 級（多半是基礎字）
  const maxKeyLevel = Math.max(0, ...keyWords.map(lv));
  const optLevels = allOptWords.map(lv).filter(x => x > 0);
  const meanOptLevel = optLevels.length ? optLevels.reduce((a, b) => a + b, 0) / optLevels.length : 0;
  const bodyLevels = bodyWords.map(lv);
  const hiCount = bodyLevels.filter(x => x >= 5).length;
  const rare = bodyWords.filter(w => w.length >= 7 && !corpusVocab.has(w)).length;

  const f = {};
  for (const k of KINDS) f['kind_' + k] = n.kind === k ? 1 : 0;
  f.logPassage = Math.log1p(wc(n.passage));
  f.stemWords = wc(n.stem);
  f.meanOptWords = optW.length ? optW.reduce((a, b) => a + b, 0) / optW.length : 0;
  f.optSpread = maxW - minW;
  f.keyIsLongest = keyW === maxW && maxW > minW ? 1 : 0;
  f.keyLenRel = maxW > 0 ? keyW / maxW : 0;
  f.nOptions = n.options.length;
  f.maxKeyLevel = maxKeyLevel;
  f.meanOptLevel = meanOptLevel;
  f.hiLevelRate = bodyWords.length ? 100 * hiCount / bodyWords.length : 0;
  f.rareRate = bodyWords.length ? 100 * rare / bodyWords.length : 0;
  return f;
}

// ---- ridge 迴歸（標準化 + 常態方程式 + 高斯消去）----
function fit(X, y, lambda = 1) {
  const n = X.length, p = X[0].length;
  const mu = [], sd = [];
  for (let j = 0; j < p; j++) {
    const col = X.map(r => r[j]);
    const m = col.reduce((a, b) => a + b, 0) / n;
    const s = Math.sqrt(col.reduce((a, b) => a + (b - m) ** 2, 0) / n) || 1;
    mu.push(m); sd.push(s);
  }
  const Z = X.map(r => r.map((v, j) => (v - mu[j]) / sd[j]));
  const ybar = y.reduce((a, b) => a + b, 0) / n;
  const yc = y.map(v => v - ybar);

  const A = Array.from({ length: p }, (_, i) =>
    Array.from({ length: p + 1 }, (_, j) => {
      if (j === p) return Z.reduce((a, r, k) => a + r[i] * yc[k], 0);
      let s = Z.reduce((a, r) => a + r[i] * r[j], 0);
      if (i === j) s += lambda * n;
      return s;
    }));
  // 高斯消去（部分樞軸）
  for (let i = 0; i < p; i++) {
    let piv = i;
    for (let k = i + 1; k < p; k++) if (Math.abs(A[k][i]) > Math.abs(A[piv][i])) piv = k;
    [A[i], A[piv]] = [A[piv], A[i]];
    if (Math.abs(A[i][i]) < 1e-10) continue;
    for (let k = 0; k < p; k++) {
      if (k === i) continue;
      const c = A[k][i] / A[i][i];
      for (let j = i; j <= p; j++) A[k][j] -= c * A[i][j];
    }
  }
  const w = A.map((r, i) => Math.abs(r[i]) < 1e-10 ? 0 : r[p] / r[i]);
  return { w, mu, sd, ybar };
}
const predict = (m, x) => m.ybar + x.reduce((a, v, j) => a + m.w[j] * (v - m.mu[j]) / m.sd[j], 0);

const rmse = (a, b) => Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0) / a.length);
function r2(yTrue, yPred) {
  const m = yTrue.reduce((a, b) => a + b, 0) / yTrue.length;
  const ss = yTrue.reduce((a, v) => a + (v - m) ** 2, 0);
  const rs = yTrue.reduce((a, v, i) => a + (v - yPred[i]) ** 2, 0);
  return 1 - rs / ss;
}
const r2d = x => Math.round(x * 1000) / 1000;
const r1 = x => Math.round(x * 10) / 10;

function crossVal(rows, X, y, k = 5, lambda = 1) {
  const idx = rows.map((_, i) => i);
  // 固定亂數種子，結果可重現
  let seed = 42;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }

  const pred = new Array(rows.length);
  const kindMeanPred = new Array(rows.length);
  for (let f = 0; f < k; f++) {
    const test = idx.filter((_, i) => i % k === f), train = idx.filter((_, i) => i % k !== f);
    const m = fit(train.map(i => X[i]), train.map(i => y[i]), lambda);
    for (const i of test) pred[i] = predict(m, X[i]);
    // 笨基準：只用該題型在訓練集的平均答對率
    const byKind = {};
    for (const i of train) (byKind[rows[i].kind] ||= []).push(y[i]);
    const km = {}; for (const [kk, vs] of Object.entries(byKind)) km[kk] = vs.reduce((a, b) => a + b, 0) / vs.length;
    const gm = train.reduce((a, i) => a + y[i], 0) / train.length;
    for (const i of test) kindMeanPred[i] = km[rows[i].kind] ?? gm;
  }
  const gmean = y.reduce((a, b) => a + b, 0) / y.length;
  return {
    模型: { RMSE: r1(rmse(y, pred)), R2: r2d(r2(y, pred)) },
    基準_各題型平均: { RMSE: r1(rmse(y, kindMeanPred)), R2: r2d(r2(y, kindMeanPred)) },
    基準_全體平均: { RMSE: r1(rmse(y, y.map(() => gmean))), R2: 0 },
    pred,
  };
}

function run({ officialPath, answersFile, statsFile, levelsFile, lambda = 1 }) {
  const { loadAnswerKeys, buildOfficialRows } = require('./review-official');
  const { loadStats, join } = require('./empirical');
  const { extract } = require('./extract-bank');
  const { loadLevels, lookup, buildRefCorpus } = require('./vocab-scope');

  const official = JSON.parse(fs.readFileSync(officialPath, 'utf8'));
  const stats = loadStats(statsFile);
  const { joined } = join(buildOfficialRows(official, loadAnswerKeys(answersFile)), stats);
  const { levelOf } = loadLevels(levelsFile);
  const corpusVocab = buildRefCorpus(official);

  const oNorm = joined.map(normalize);
  const feats = oNorm.map(n => featurize(n, levelOf, lookup, corpusVocab));
  const names = Object.keys(feats[0]);
  const X = feats.map(f => names.map(k => f[k]));
  const y = joined.map(r => r.P);

  const cv = crossVal(oNorm, X, y, 5, lambda);
  const model = fit(X, y, lambda);
  const weights = Object.fromEntries(names.map((k, i) => [k, r2d(model.w[i])])
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])));

  // 套到原創題庫
  const bank = extract().map(normalize);
  const bankPred = bank.map(n => {
    const f = featurize(n, levelOf, lookup, corpusVocab);
    return Math.max(0, Math.min(100, predict(model, names.map(k => f[k]))));
  });

  const dist = arr => {
    const v = [...arr].sort((a, b) => a - b);
    const at = q => r1(v[Math.min(v.length - 1, Math.floor(q * v.length))]);
    return { n: v.length, mean: r1(v.reduce((a, b) => a + b, 0) / v.length),
             p10: at(0.1), p25: at(0.25), median: at(0.5), p75: at(0.75), p90: at(0.9) };
  };
  const byKind = {};
  bank.forEach((n, i) => (byKind[n.kind] ||= []).push(bankPred[i]));
  const realByKind = {};
  joined.forEach(r => (realByKind[r.kind] ||= []).push(r.P));

  const perKind = {};
  for (const k of KINDS) {
    if (!byKind[k] && !realByKind[k]) continue;
    perKind[k] = {
      原創題_預測答對率: byKind[k] ? dist(byKind[k]) : null,
      真題_實際答對率: realByKind[k] ? dist(realByKind[k]) : null,
      差距: byKind[k] && realByKind[k]
        ? r1(dist(byKind[k]).mean - dist(realByKind[k]).mean) : null,
    };
  }

  return {
    訓練樣本: joined.length,
    特徵數: names.length,
    交叉驗證: { 模型: cv.模型, 基準_各題型平均: cv.基準_各題型平均, 基準_全體平均: cv.基準_全體平均 },
    特徵權重_標準化後: weights,
    原創題庫: {
      n: bank.length,
      整體預測答對率: dist(bankPred),
      真題整體實際答對率: dist(y),
      依題型: perKind,
      偏易_預測高於80: bank.filter((_, i) => bankPred[i] > 80).length,
      偏難_預測低於30: bank.filter((_, i) => bankPred[i] < 30).length,
    },
    最易的20題: bank.map((n, i) => ({ id: n.id, kind: n.kind, 預測: r1(bankPred[i]) }))
      .sort((a, b) => b.預測 - a.預測).slice(0, 20),
    最難的20題: bank.map((n, i) => ({ id: n.id, kind: n.kind, 預測: r1(bankPred[i]) }))
      .sort((a, b) => a.預測 - b.預測).slice(0, 20),
    _bankPred: bank.map((n, i) => [n.id, r1(bankPred[i])]),
  };
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const arg = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  const home = process.env.HOME || '';
  const res = run({
    officialPath: arg('--official') || path.join(home, 'corpus/official.json'),
    answersFile: arg('--answers') || path.join(__dirname, '..', '..', 'assets', 'past-exams-senior.js'),
    statsFile: arg('--stats') || path.join(home, 'corpus/ceec-item-stats.json'),
    levelsFile: arg('--levels') || path.join(home, 'corpus/ceec-vocab-levels.json'),
    lambda: +(arg('--lambda') || 1),
  });
  const out = arg('--json');
  if (out) { fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log(`已寫出 ${out}`); }
  else { const { _bankPred, ...rest } = res; console.log(JSON.stringify(rest, null, 1)); }
}

module.exports = { normalize, featurize, fit, predict, crossVal, run, KIND_MAP, KINDS };
