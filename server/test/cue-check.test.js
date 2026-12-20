'use strict';
/*
 * 猜題線索：整個題庫統計才看得出來的漏洞，逐題審題看不到。
 *
 * 2026-12-20 以前，高三閱讀 73% 的正解是最長選項、篇章結構基礎 88%，錯誤選項帶 always／only
 * 的比率是正解的五倍以上；前面多輪逐題校對都沒有發現，因為每一題單獨看都沒有錯。
 * 這一支把 tools/audit/cue-check.js 的量測接進 npm test：門檻是修完當下的數字，只能變好。
 * 新增或改寫題目若讓某項回升，這裡會失敗，並列出代表題號。
 */
const test = require('node:test');
const assert = require('node:assert');
const { run } = require('../../tools/audit/cue-check');

const res = run();

// 句子型選項（閱讀、篇章結構）：長度與絕對字眼才有意義。單字型選項常常等長，不量長度。
const CEILING = {
  'senior/reading':   { keyLongest: 23, distractorAbsolute: 8.3, verbatim: 2 },
  'senior/structure': { keyLongest: 26, distractorAbsolute: 12, verbatim: 0 },
  'junior/reading':   { keyLongest: 24.5, distractorAbsolute: 7, verbatim: 2 }
};

for (const [name, max] of Object.entries(CEILING)) {
  const [stage, kind] = name.split('/');
  test(`猜題線索：${name} 正解最長、錯誤選項絕對字眼、照抄原文不得回升`, () => {
    const m = res[stage][kind];
    assert.ok(m.keyLongest <= max.keyLongest,
      `正解最長 ${m.keyLongest}%，超過 ${max.keyLongest}%：${m.examples.longest.join(' ')}`);
    assert.ok(m.absolute.distractor <= max.distractorAbsolute,
      `錯誤選項帶絕對字眼 ${m.absolute.distractor}%，超過 ${max.distractorAbsolute}%：${m.examples.absolute.join(' ')}`);
    assert.ok(m.verbatim <= max.verbatim, `正解照抄原文 ${m.verbatim} 題，超過 ${max.verbatim} 題：${m.examples.verbatim.join(' ')}`);
  });
}

test('猜題線索：句子型選項的錯誤選項帶絕對字眼的比率，不得超過正解的兩倍半', () => {
  for (const name of Object.keys(CEILING)) {
    const [stage, kind] = name.split('/');
    const { key, distractor } = res[stage][kind].absolute;
    assert.ok(distractor <= Math.max(key, 2) * 2.5, `${name}：錯誤選項 ${distractor}%，正解 ${key}%`);
  }
});

test('猜題線索：題數夠多的題型，正解不能集中在某個字母位置', () => {
  for (const [stage, kinds] of Object.entries(res)) {
    for (const [kind, m] of Object.entries(kinds)) {
      if (!m.letters || m.n < 100) continue;
      const total = Object.values(m.letters).reduce((a, b) => a + b, 0);
      for (const [letter, count] of Object.entries(m.letters)) {
        const share = count / total;
        assert.ok(share >= 0.15 && share <= 0.35, `${stage}/${kind} 正解落在 ${letter} 的比率 ${(100 * share).toFixed(1)}%`);
      }
    }
  }
});
