'use strict';

// 原創題試測統計：由匿名作答資料算出每題的答對率 p 與鑑別度 d，
// 再與官方歷屆同題型的實測區間比對，標出落在區間外的題目。
// 國三（題號 v…）比對國中教育會考 105–115；高三（題號 s…）比對學測 111–115 與指考 104–110。
const fs = require('node:fs');
const path = require('node:path');

const KINDS_JUNIOR = ['phrase', 'grammar', 'cloze', 'reading'];
const KINDS_SENIOR = ['phrase', 'grammar', 'cloze', 'wordbank', 'structure', 'reading'];

// 原創題型對應到官方試卷的大題，決定每題拿哪一段區間來比。
// 學測／指考：1–10 詞彙、11–20 綜合測驗、21–30 文意選填、篇章結構、其後為閱讀測驗。
const SENIOR_SECTION = {
  phrase: '詞彙', grammar: '詞彙', cloze: '綜合測驗', wordbank: '文意選填',
  structure: '篇章結構', reading: '閱讀測驗'
};
const SENIOR_RANGES = {
  gsat: { 詞彙: [1, 10], 綜合測驗: [11, 20], 文意選填: [21, 30], 篇章結構: [31, 34], 閱讀測驗: [35, 46] },
  ast: { 詞彙: [1, 10], 綜合測驗: [11, 20], 文意選填: [21, 30], 篇章結構: [31, 35], 閱讀測驗: [36, 51] }
};

function readScript(file, name) {
  return Function(fs.readFileSync(path.join(__dirname, '..', file), 'utf8') + `;return ${name}`)();
}

function mean(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function correlate(x, y) {
  const xMean = mean(x);
  const yMean = mean(y);
  let covariance = 0;
  let xSquares = 0;
  let ySquares = 0;
  for (let i = 0; i < x.length; i++) {
    const a = x[i] - xMean;
    const b = y[i] - yMean;
    covariance += a * b;
    xSquares += a * a;
    ySquares += b * b;
  }
  return xSquares && ySquares ? covariance / Math.sqrt(xSquares * ySquares) : null;
}

const LETTERS = 'ABCDEFGHIJKL';

// 回傳 Map：題號 -> { key: 正解字母, options: 選項數, kind: 題庫中的練習題型 }
//
// 題號一律照 tools/build.js 的規則由「原稿的題型與順序」產生，不能用題庫陣列的索引回推：
// build.js 支援 practiceKind，原稿寫在 phrase 的題目可以被歸到 grammar 去練習，
// 兩邊的索引因此對不起來（國三 v2–v6 共有 54 題這樣用）。
function builtAnswerKeys(stage) {
  const senior = stage === 'senior';
  const prefix = senior ? 's' : 'v';
  const bankFile = senior ? 'data/bank-senior.js' : 'data/bank.js';
  const bankName = senior ? 'BANK_SENIOR' : 'BANK';
  const kinds = senior ? KINDS_SENIOR : KINDS_JUNIOR;
  const window = {};
  Function('window', fs.readFileSync(path.join(__dirname, '..', bankFile), 'utf8'))(window);

  // 原稿：題號 -> 正解的選項文字
  const authoredAnswer = new Map();
  for (const volume of window[bankName].vols) {
    const src = require(`../content/${prefix}${volume.vol}.js`);
    for (const kind of ['phrase', 'grammar']) {
      (src[kind] || []).forEach((item, i) => {
        authoredAnswer.set(`${prefix}${volume.vol}-${kind[0]}${i}`, item.opts[item.ans]);
      });
    }
    for (const kind of ['cloze', 'structure', 'reading']) {
      (src[kind] || []).forEach((group, gi) => {
        group.items.forEach((item, i) => {
          authoredAnswer.set(`${prefix}${volume.vol}-${kind[0]}${gi}-${i}`, item.opts[item.ans]);
        });
      });
    }
    // 文意選填的正解不在每題自己的 opts 裡，而是整篇共用選項池的某一個字。
    (src.wordbank || []).forEach((group, gi) => {
      group.items.forEach((item, i) => {
        authoredAnswer.set(`${prefix}${volume.vol}-w${gi}-${i}`, group.pool[item.ans]);
      });
    });
  }

  // 題庫：題號 -> 洗牌後的選項，與原稿的正解文字比對出正解字母
  const answers = new Map();
  for (const volume of window[bankName].vols) {
    for (const kind of kinds) {
      for (const entry of volume[kind] || []) {
        for (const [n, item] of (entry.b || [entry]).entries()) {
          const id = entry.b ? `${entry.i}-${n}` : entry.i;
          const correct = authoredAnswer.get(id);
          if (correct === undefined) throw Error(`題庫與原稿對不起來，請先執行 npm run build：${id}`);
          const at = item.o.indexOf(correct);
          if (at < 0) throw Error(`題庫與原稿對不起來，請先執行 npm run build：${id}`);
          answers.set(id, { key: LETTERS[at], options: item.o.length, kind });
        }
      }
    }
  }
  return answers;
}

// 國三：會考 105–115 全卷的實測 p、d 範圍（會考不分大題公布，故只有一組區間）。
function juniorReference() {
  const stats = readScript('assets/past-stats.js', 'pastStats');
  const valid = Object.entries(stats)
    .filter(([year]) => year >= 105 && year <= 115)
    .flatMap(([, year]) => year.p.map((p, i) => [p, year.d[i]]).filter(pair => pair.every(Number.isFinite)));
  return {
    reference: '105–115 年會考英語閱讀，納入通過率與鑑別度都有公布的題目',
    bySection: {
      全卷: {
        referenceItems: valid.length,
        p: [Math.min(...valid.map(x => x[0])), Math.max(...valid.map(x => x[0]))],
        d: [Math.min(...valid.map(x => x[1])), Math.max(...valid.map(x => x[1]))]
      }
    }
  };
}

// 高三：學測 111–115、指考 104–110，依大題分別統計，因為各大題難度分布明顯不同。
function seniorReference() {
  const stats = readScript('assets/past-stats-senior.js', 'pastSeniorStats');
  const buckets = {};
  for (const [kind, years] of Object.entries(stats)) {
    for (const [, entry] of Object.entries(years)) {
      for (const [section, [from, to]] of Object.entries(SENIOR_RANGES[kind])) {
        for (let n = from; n <= to && n <= entry.p.length; n++) {
          const p = entry.p[n - 1];
          const d = entry.d[n - 1];
          if (!Number.isFinite(p) || !Number.isFinite(d)) continue;
          (buckets[section] ||= []).push([p, d]);
        }
      }
    }
  }
  const bySection = {};
  for (const [section, pairs] of Object.entries(buckets)) {
    const ps = pairs.map(x => x[0]).sort((a, b) => a - b);
    const ds = pairs.map(x => x[1]).sort((a, b) => a - b);
    const at = (arr, q) => arr[Math.min(arr.length - 1, Math.floor(arr.length * q))];
    bySection[section] = {
      referenceItems: pairs.length,
      p: [ps[0], ps[ps.length - 1]],
      d: [ds[0], ds[ds.length - 1]],
      // 建議出題落點：取官方該大題的四分位區間，避免只用極值而失去意義。
      pTarget: [at(ps, 0.25), at(ps, 0.75)],
      pMedian: at(ps, 0.5),
      dTarget: [at(ds, 0.25), at(ds, 0.75)]
    };
  }
  return { reference: '學測 111–115、指考 104–110 英文考科，依大題分段統計', bySection };
}

function summarize(file) {
  const lines = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const [ids, ...attempts] = lines.map(line => line.split(',').map(cell => cell.trim()));
  if (ids.length < 2 || new Set(ids).size !== ids.length) throw Error('首列須含至少兩個不同的原創題號');
  if (attempts.length < 2) throw Error('至少需要兩份完整試答');
  const stage = ids.every(id => id.startsWith('s')) ? 'senior'
    : ids.every(id => id.startsWith('v')) ? 'junior'
    : null;
  if (!stage) throw Error('同一份試測不能混用國三（v…）與高三（s…）題號');
  const lookup = builtAnswerKeys(stage);
  const meta = ids.map(id => {
    const found = lookup.get(id);
    if (!found) throw Error(`查不到題號或須重新建置：${id}`);
    return found;
  });
  const scores = attempts.map((row, i) => {
    if (row.length !== ids.length) throw Error(`第 ${i + 2} 列的答案數與題號數不符`);
    return row.map((choice, n) => {
      const allowed = LETTERS.slice(0, meta[n].options);
      if (!allowed.includes(choice)) {
        throw Error(`第 ${i + 2} 列第 ${n + 1} 題需要 ${allowed[0]}–${allowed[allowed.length - 1]} 之間的大寫選項`);
      }
      return Number(choice === meta[n].key);
    });
  });
  const totals = scores.map(row => row.reduce((sum, correct) => sum + correct, 0));
  const ref = stage === 'senior' ? seniorReference() : juniorReference();
  const outside = (value, limits) => value === null ? null : value < limits[0] || value > limits[1];
  return {
    stage: stage === 'senior' ? '高三' : '國三',
    n: attempts.length,
    reference: ref.reference,
    bySection: ref.bySection,
    items: ids.map((id, i) => {
      const item = scores.map(row => row[i]);
      const p = mean(item);
      const d = correlate(item, totals);
      const correctedD = correlate(item, totals.map((total, n) => total - item[n]));
      const section = stage === 'senior' ? SENIOR_SECTION[meta[i].kind] : '全卷';
      const band = ref.bySection[section];
      const counts = {};
      for (const letter of LETTERS.slice(0, meta[i].options)) counts[letter] = 0;
      for (const row of attempts) counts[row[i]]++;
      return {
        id, section, p, d, correctedD, counts,
        outsideObservedReference: { p: outside(p, band.p), d: outside(d, band.d) },
        // 只有高三有四分位建議區間；落在區間外不代表題目錯，而是提醒難度偏離官方常態。
        outsideTargetBand: band.pTarget ? { p: outside(p, band.pTarget), d: outside(d, band.dTarget) } : null
      };
    })
  };
}

if (process.argv.length === 3 && process.argv[2] === '--reference') {
  console.log(JSON.stringify({ junior: juniorReference(), senior: seniorReference() }, null, 2));
} else if (process.argv.length !== 3) {
  console.error('用法：node tools/pilot-stats.js 匿名作答.csv');
  console.error('　　　node tools/pilot-stats.js --reference   # 只印出官方難度區間');
  process.exitCode = 1;
} else {
  try {
    console.log(JSON.stringify(summarize(process.argv[2]), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
