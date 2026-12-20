'use strict';
/*
 * 盲答審題報告：unique 與 defenses[].holds 自相矛盾的判決，不能再被當成「題目可能雙解」。
 *
 * 7.2 全量審題有 177 筆「有辯護成立卻仍宣稱唯一」，它們幾乎就是 191 題「干擾項可辯護」
 * 清單本身；7.4 人工複核 78 題的結果是 0 題成立。這一支守住 report() 的分流：
 * 矛盾判決只丟掉唯一性旗標，盲答不同、超出範圍這類旗標照留。
 */
const test = require('node:test');
const assert = require('node:assert');
const { report } = require('../../tools/audit/blind-review');

const row = { id: 'x1', kind: 'phrase', vol: 1, stem: 'She is good ___ math.', passage: '', options: ['at', 'in', 'on', 'for'], ansIndex: 0 };
const defenses = holds => [1, 2, 3].map(option => ({ option, bestCase: '替這個選項辯護的理由', holds: holds.includes(option), reason: '嚴格檢查後的判斷理由' }));
const verdict = (extra) => ({ answer: 0, evidence: 'good', unique: true, scopeFit: true, defenses: defenses([]), ...extra });

test('盲答報告：有辯護成立卻宣稱唯一，唯一性旗標不計入標記', () => {
  const res = report([row], [{ id: 'x1', verdict: verdict({ defenses: defenses([2]) }) }]);
  assert.equal(res.flagged.length, 0, '矛盾判決不應出現在要人工覆核題目的標記清單');
  assert.equal(res.selfContradicted.length, 1);
  assert.deepEqual(res.selfContradicted[0].dropped, ['干擾項可辯護：on']);
  assert.ok(res.invalid[0].problems.includes('有辯護成立卻仍宣稱唯一'));
});

test('盲答報告：宣稱不唯一卻沒有辯護成立，也只剝掉唯一性旗標', () => {
  const res = report([row], [{ id: 'x1', verdict: verdict({ unique: false }) }]);
  assert.equal(res.flagged.length, 0);
  assert.deepEqual(res.selfContradicted[0].dropped, ['審題者認為不唯一']);
});

test('盲答報告：矛盾判決的盲答不同與超出範圍旗標照留', () => {
  const res = report([row], [{ id: 'x1', verdict: verdict({ answer: 1, defenses: [0, 2, 3].map(option => ({ option, bestCase: '替這個選項辯護的理由', holds: option === 0, reason: '嚴格檢查後的判斷理由' })), scopeFit: false, scopeNote: '超出英文1' }) }]);
  assert.equal(res.selfContradicted.length, 1);
  assert.deepEqual(res.flagged[0].flags, ['盲答與原答案不同', '超出範圍：超出英文1']);
});

test('盲答報告：前後一致的雙解判決仍然標記', () => {
  const res = report([row], [{ id: 'x1', verdict: verdict({ unique: false, defenses: defenses([1]) }) }]);
  assert.equal(res.selfContradicted.length, 0);
  assert.deepEqual(res.flagged[0].flags, ['審題者認為不唯一', '干擾項可辯護：in']);
});
