'use strict';

// 固定試卷的匿名作答資料。從題庫已建置的選項順序讀取 A、B、C、D。
const fs = require('node:fs');
const path = require('node:path');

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

function builtAnswerKeys() {
  const window = {};
  Function('window', fs.readFileSync(path.join(__dirname, '../data/bank.js'), 'utf8'))(window);
  const answers = new Map();
  for (const volume of window.BANK.vols) {
    const authored = require(`../content/v${volume.vol}.js`);
    for (const kind of ['phrase', 'grammar', 'cloze', 'reading']) {
      for (const [index, entry] of volume[kind].entries()) {
        for (const [n, item] of (entry.b || [entry]).entries()) {
          const id = entry.b ? `${entry.i}-${n}` : entry.i;
          const source = entry.b ? authored[kind][index].items[n] : authored[kind][index];
          answers.set(id, 'ABCD'[item.o.indexOf(source.opts[source.ans])]);
        }
      }
    }
  }
  return answers;
}

function compareToOfficial() {
  const stats = readScript('assets/past-stats.js', 'pastStats');
  const valid = Object.entries(stats).filter(([year]) => year >= 105 && year <= 115).flatMap(([, year]) => year.p
    .map((p, i) => [p, year.d[i]]).filter(pair => pair.every(Number.isFinite)));
  return {
    referenceItems: valid.length,
    p: [Math.min(...valid.map(x => x[0])), Math.max(...valid.map(x => x[0]))],
    d: [Math.min(...valid.map(x => x[1])), Math.max(...valid.map(x => x[1]))],
  };
}

function summarize(file) {
  const lines = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const [ids, ...attempts] = lines.map(line => line.split(',').map(cell => cell.trim()));
  if (ids.length < 2 || new Set(ids).size !== ids.length) throw Error('首列須含至少兩個不同的原創題號');
  if (attempts.length < 2) throw Error('至少需要兩份完整試答');
  const lookup = builtAnswerKeys();
  const keys = ids.map(id => {
    const key = lookup.get(id);
    if (!key) throw Error(`查不到題號或須重新建置：${id}`);
    return key;
  });
  const scores = attempts.map((row, i) => {
    if (row.length !== ids.length || row.some(letter => !/^[ABCD]$/.test(letter))) {
      throw Error(`第 ${i + 2} 列需要每題一個大寫 A–D 選項`);
    }
    return row.map((choice, n) => Number(choice === keys[n]));
  });
  const totals = scores.map(row => row.reduce((sum, correct) => sum + correct, 0));
  const range = compareToOfficial();
  const outside = (value, limits) => value === null ? null : value < limits[0] || value > limits[1];
  return {
    n: attempts.length,
    reference: '105–115 年會考英語閱讀，納入通過率與鑑別度都有公布的題目',
    range,
    items: ids.map((id, i) => {
      const item = scores.map(row => row[i]);
      const p = mean(item);
      const d = correlate(item, totals);
      const correctedD = correlate(item, totals.map((total, n) => total - item[n]));
      const counts = Object.fromEntries([...'ABCD'].map(letter => [letter, 0]));
      for (const row of attempts) counts[row[i]]++;
      return { id, p, d, correctedD, counts, outsideObservedReference: { p: outside(p, range.p), d: outside(d, range.d) } };
    }),
  };
}

if (process.argv.length !== 3) {
  console.error('用法：node tools/pilot-stats.js 匿名作答.csv');
  process.exitCode = 1;
} else {
  try {
    console.log(JSON.stringify(summarize(process.argv[2]), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
