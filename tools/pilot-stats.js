'use strict';

// 固定試卷的匿名作答資料 → 每題的實測通過率 p 與鑑別度 d。
// 兩個學制都支援：國三對照會考歷屆的全卷區間，高三對照學測／指考各大題的區間。
//
//   node tools/pilot-stats.js 匿名作答.csv [--stage junior|senior]
//   node tools/pilot-stats.js --reference [--stage senior]
//
// 答案鍵一律從 tools/audit/extract-bank.js 取（題號 → 作者原始正解），再到建置產物裡
// 找該題號洗牌後的選項順序。不要再用「建置陣列索引 == 原稿陣列索引」去對：build.js 的
// practiceKind 會把作者寫成 phrase 的題歸到 grammar，兩邊順序就不一樣，舊版因此在
// 國三路徑直接丟 Cannot read properties of undefined (reading 'opts')。
const fs = require('node:fs');
const path = require('node:path');
const { extract } = require('./audit/extract-bank');

const LETTERS = 'ABCDEFGHIJKL';

const STAGE = {
  junior: { bank: 'data/bank.js', global: 'BANK', kinds: ['phrase', 'grammar', 'cloze', 'reading'] },
  senior: { bank: 'data/bank-senior.js', global: 'BANK_SENIOR',
    kinds: ['phrase', 'grammar', 'cloze', 'structure', 'reading', 'wordfill', 'sentencebank'] }
};

// 高三各大題的題號範圍（依 115 學年度起的學測第壹部分配額）。
const SENIOR_SECTION = {
  phrase: '詞彙', grammar: '詞彙', cloze: '綜合測驗', wordfill: '文意選填',
  structure: '篇章結構', sentencebank: '篇章結構', reading: '閱讀測驗'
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

function quantile(sorted, p) {
  if (!sorted.length) return null;
  return sorted[Math.min(sorted.length - 1, Math.floor(p * (sorted.length - 1)))];
}

// 題號 → 建置後的選項陣列。單題帶自己的 i，題組以「組 id-序號」組成。
function builtEntries(stage) {
  const cfg = STAGE[stage];
  const sandbox = {};
  Function('window', fs.readFileSync(path.join(__dirname, '..', cfg.bank), 'utf8'))(sandbox);
  const map = new Map();
  for (const volume of sandbox[cfg.global].vols) {
    for (const kind of cfg.kinds) {
      for (const entry of volume[kind] || []) {
        if (entry.b) entry.b.forEach((item, n) => map.set(`${entry.i}-${n}`, item));
        else map.set(entry.i, entry);
      }
    }
  }
  return map;
}

function answerKeys(stage) {
  const built = builtEntries(stage);
  const keys = new Map();
  const missing = [];
  for (const row of extract(stage)) {
    const entry = built.get(row.id);
    if (!entry) { missing.push(row.id); continue; }
    const at = entry.o.indexOf(row.answer);
    if (at < 0) { missing.push(row.id); continue; }
    keys.set(row.id, { letter: LETTERS[at], kind: row.kind, options: entry.o.length });
  }
  if (missing.length) {
    throw Error(`有 ${missing.length} 題在建置產物裡對不到正解，請先跑 npm run build：${missing.slice(0, 5).join(' ')}`);
  }
  return keys;
}

// 國三：會考歷屆閱讀的全卷區間。高三：學測／指考各大題的區間。
function reference(stage) {
  if (stage === 'junior') {
    const stats = readScript('assets/past-stats.js', 'pastStats');
    const valid = Object.entries(stats)
      .filter(([year]) => year >= 105 && year <= 115)
      .flatMap(([, year]) => year.p.map((p, i) => [p, year.d[i]]).filter(pair => pair.every(Number.isFinite)));
    return {
      source: '105–115 年會考英語閱讀，納入通過率與鑑別度都有公布的題目',
      bands: { 全卷: {
        items: valid.length,
        p: [Math.min(...valid.map(x => x[0])), Math.max(...valid.map(x => x[0]))],
        d: [Math.min(...valid.map(x => x[1])), Math.max(...valid.map(x => x[1]))]
      } }
    };
  }
  const stats = readScript('assets/past-stats-senior.js', 'pastSeniorStats');
  const bySection = {};
  for (const [exam, years] of Object.entries(stats)) {
    for (const year of Object.values(years)) {
      for (const [section, [from, to]] of Object.entries(SENIOR_RANGES[exam])) {
        for (let n = from; n <= to; n++) {
          const p = year.p?.[n - 1];
          const d = year.d?.[n - 1];
          if (!Number.isFinite(p) || !Number.isFinite(d)) continue;
          (bySection[section] = bySection[section] || []).push([p, d]);
        }
      }
    }
  }
  const bands = {};
  for (const [section, pairs] of Object.entries(bySection)) {
    const ps = pairs.map(x => x[0]).sort((a, b) => a - b);
    const ds = pairs.map(x => x[1]).sort((a, b) => a - b);
    bands[section] = {
      items: pairs.length,
      p: [ps[0], ps[ps.length - 1]],
      d: [ds[0], ds[ds.length - 1]],
      // 設計新題時真正該瞄準的是中段，不是極值。
      pTarget: [quantile(ps, 0.25), quantile(ps, 0.75)],
      dTarget: [quantile(ds, 0.25), quantile(ds, 0.75)]
    };
  }
  return { source: '學測 111–115、指考 104–110 之大考中心工作報告逐題答對率與鑑別度', bands };
}

function sectionOf(stage, kind) {
  return stage === 'senior' ? SENIOR_SECTION[kind] : '全卷';
}

function summarize(file, stage) {
  const lines = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const [ids, ...attempts] = lines.map(line => line.split(',').map(cell => cell.trim()));
  if (ids.length < 2 || new Set(ids).size !== ids.length) throw Error('首列須含至少兩個不同的原創題號');
  if (attempts.length < 2) throw Error('至少需要兩份完整試答');
  const lookup = answerKeys(stage);
  const meta = ids.map(id => {
    const entry = lookup.get(id);
    if (!entry) throw Error(`查不到題號或須重新建置：${id}（這份作答是 ${stage} 學制嗎？）`);
    return entry;
  });
  const scores = attempts.map((row, i) => {
    if (row.length !== ids.length) throw Error(`第 ${i + 2} 列的欄數與題號列不符`);
    row.forEach((letter, n) => {
      const allowed = LETTERS.slice(0, meta[n].options);
      if (!allowed.includes(letter)) {
        throw Error(`第 ${i + 2} 列第 ${n + 1} 題需要 ${allowed[0]}–${allowed[allowed.length - 1]} 的大寫選項，收到「${letter}」`);
      }
    });
    return row.map((choice, n) => Number(choice === meta[n].letter));
  });
  const totals = scores.map(row => row.reduce((sum, correct) => sum + correct, 0));
  const ref = reference(stage);
  const outside = (value, limits) => value === null || !limits ? null : value < limits[0] || value > limits[1];
  return {
    stage,
    n: attempts.length,
    reference: ref.source,
    bands: ref.bands,
    items: ids.map((id, i) => {
      const item = scores.map(row => row[i]);
      const p = mean(item);
      const d = correlate(item, totals);
      const correctedD = correlate(item, totals.map((total, n) => total - item[n]));
      const section = sectionOf(stage, meta[i].kind);
      const band = ref.bands[section];
      const counts = Object.fromEntries([...LETTERS.slice(0, meta[i].options)].map(letter => [letter, 0]));
      for (const row of attempts) counts[row[i]]++;
      return {
        id, section, p, d, correctedD, counts,
        outsideObservedReference: { p: outside(p, band && band.p), d: outside(d, band && band.d) },
        outsideDesignTarget: { p: outside(p, band && band.pTarget), d: outside(d, band && band.dTarget) }
      };
    })
  };
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const si = argv.indexOf('--stage');
  const stage = si >= 0 ? argv[si + 1] : 'senior';
  if (!STAGE[stage]) {
    console.error('--stage 只接受 junior 或 senior');
    process.exitCode = 1;
  } else if (argv.includes('--reference')) {
    console.log(JSON.stringify(reference(stage), null, 2));
  } else {
    const csv = argv.find(a => !a.startsWith('--') && a !== stage);
    if (!csv) {
      console.error('用法：node tools/pilot-stats.js 匿名作答.csv [--stage junior|senior]');
      console.error('　　　node tools/pilot-stats.js --reference [--stage senior]');
      process.exitCode = 1;
    } else {
      try {
        console.log(JSON.stringify(summarize(csv, stage), null, 2));
      } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
      }
    }
  }
}

module.exports = { answerKeys, reference, summarize, SENIOR_RANGES, SENIOR_SECTION };
