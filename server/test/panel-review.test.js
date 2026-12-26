'use strict';
/* 多模型作答審題。不呼叫真的模型：用已知能力的假模型，檢查打亂、還原、接續與門檻計算。 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { extract } = require('../../tools/audit/extract-bank');
const { hash, permutation } = require('../../tools/audit/shuffle');
const blind = require('../../tools/audit/blind-review');
const P = require('../../tools/audit/panel-review');

const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const all = [...extract('junior'), ...extract('senior')];

test('送審順序：正解不得集中在任何一個位置（舊審題工具與多模型工具都要）', () => {
  const single = all.filter(r => !r.shared);
  const spots = [0, 0, 0, 0];
  for (const { row, order, prompt } of blind.buildPrompts(single, null)) {
    spots[prompt.options.indexOf(row.answer)]++;
    assert.equal(order[prompt.options.indexOf(row.answer)], row.ansIndex);
  }
  for (const n of spots) assert.ok(n / single.length > 0.2 && n / single.length < 0.3, `正解位置分布 ${spots}`);

  const spots2 = [0, 0, 0, 0];
  for (const u of P.toUnits(single)) {
    const { orders } = P.buildCall(u, 'm', 0);
    u.rows.forEach((r, i) => spots2[orders[i].indexOf(r.ansIndex)]++);
  }
  for (const n of spots2) assert.ok(n / single.length > 0.2 && n / single.length < 0.3, `正解位置分布 ${spots2}`);
});

test('共用選項池：正解的順序不得和空格順序一致', () => {
  const units = P.toUnits(all.filter(r => r.shared));
  assert.equal(units.length, 40);
  let same = 0, n = 0;
  for (const u of units) {
    const { orders } = P.buildCall(u, 'm', 0);
    u.rows.forEach((r, i) => { n++; same += orders[i].indexOf(r.ansIndex) === i; });
  }
  assert.ok(same / n < 0.25, `${same}/${n} 格的正解仍在同一個順位`);
});

test('舊審題工具：判決存檔前換回題庫原本的索引', async () => {
  const rows = all.slice(0, 7);
  const ask = async ({ input }) => ({
    items: input.items.map((it, i) => ({
      answer: it.options.indexOf(rows.find(r => r.stem === it.stem).answer),
      defenses: [{ option: it.options.indexOf(rows.find(r => r.stem === it.stem).options[2]), holds: false }]
    }))
  });
  for (const { id, verdict } of await blind.run(blind.buildPrompts(rows, null, 3, 'junior'), ask, { stage: 'junior' })) {
    assert.equal(verdict.answer, rows.find(r => r.id === id).ansIndex);
    assert.equal(verdict.defenses[0].option, 2);
  }
});

test('送出的內容不含題號、答案、解說、考點', () => {
  for (const u of P.toUnits(all)) {
    const { input } = P.buildCall(u, 'm', 0);
    assert.deepEqual(Object.keys(input).filter(k => !['passage', 'options', 'questions'].includes(k)), []);
    for (const q of input.questions) {
      assert.deepEqual(Object.keys(q).filter(k => !['ref', 'question', 'blank', 'options'].includes(k)), []);
    }
  }
});

test('回答對不上題目就退回：缺題、重複、沒有這個字母', () => {
  const u = P.toUnits(all.filter(r => r.kind === 'reading'))[0];
  const { orders } = P.buildCall(u, 'm', 0);
  const good = u.rows.map((r, i) => ({ ref: `Q${i + 1}`, answer: L[orders[i].indexOf(r.ansIndex)], alsoCorrect: [] }));
  // 回傳順序顛倒也要對得上
  const votes = P.readAnswers(u, orders, { answers: good.slice().reverse() });
  for (const r of u.rows) assert.deepEqual(votes[r.id], [r.ansIndex, []]);
  assert.throws(() => P.readAnswers(u, orders, { answers: good.slice(1) }));
  assert.throws(() => P.readAnswers(u, orders, { answers: [good[0], ...good.slice(0, -1)] }));
  assert.throws(() => P.readAnswers(u, orders, { answers: [{ ...good[0], answer: 'Z' }, ...good.slice(1)] }));
});

// 假模型：看得懂題目（用選項文字查正解），以固定機率答錯。
function fakeModel(units, accuracy, { sees = 0 } = {}) {
  const info = new Map();
  for (const u of units) for (const r of u.rows) info.set(JSON.stringify([u.rows[0].passage || '', r.stem || '', r.blankNo ?? null, r.options.slice().sort()]), r);
  return async ({ input }) => ({
    answers: input.questions.map(q => {
      const options = q.options || input.options;
      const r = info.get(JSON.stringify([input.passage || '', q.question || '', q.blank ?? null, Object.values(options).sort()]));
      const letter = i => Object.keys(options).find(k => options[k] === r.options[i]);
      const roll = s => (hash(`${s}|${r.id}|${JSON.stringify(options)}`) % 1000) / 1000;
      const ok = roll('ok') < accuracy;
      const target = r.seedTarget;
      return {
        ref: q.ref,
        answer: letter(ok ? r.ansIndex : (r.ansIndex + 1 + Math.floor(roll('w') * (r.options.length - 1))) % r.options.length),
        alsoCorrect: ok && target !== undefined && roll('see') < sees ? [letter(target)] : []
      };
    })
  });
}

function fakeSet() {
  const official = P.toUnits(all.filter((r, i) => i % 7 === 0 && !r.shared).map(r => ({ ...r, id: `off-${r.id}`, group: null, passage: '' , stem: r.id })));
  const { rows, seeds } = P.seedRows();
  for (const r of rows) r.seedTarget = seeds.find(s => s.id === r.id).target;
  const items = official.flatMap((u, k) => u.rows.map(r => ({ id: r.id, key: r.ansIndex, options: r.options.length, half: k % 2 })));
  return { units: [...official, ...P.toUnits(rows, 'two:')], official: items, seeds };
}

test('門檻校準：夠強的模型通過，太弱或看不出雙解的不通過', async () => {
  const set = fakeSet();
  const go = async (acc, sees) => {
    const ask = fakeModel(set.units, acc, { sees });
    const { calls, failed } = await P.runPanel(set.units, { models: ['a', 'b'], rounds: 2, askFor: () => ask });
    assert.equal(failed.length, 0);
    return P.calibrate(set.official, set.seeds, P.tally(calls), 4);
  };
  const strong = await go(0.96, 0.95);
  assert.ok(strong.pass, strong.reasons.join('；'));
  assert.ok((await go(0.96, 0)).reasons.some(r => r.includes('雙解')));
  assert.equal((await go(0.55, 0.95)).pass, false);
});

test('判定：題庫答案鍵寫錯會標「答案鍵可疑」，兩個都對會標「可能雙解」', () => {
  const v = (answer, also = []) => ({ model: 'm', answer, also });
  assert.deepEqual([P.judge([v(2), v(2), v(2), v(0)], 0)].map(j => [j.type, j.option, j.signal])[0], ['答案鍵可疑', 2, 3]);
  assert.deepEqual([P.judge([v(0, [1]), v(0, [1]), v(1, [0]), v(0)], 0)].map(j => [j.type, j.option, j.signal])[0], ['可能雙解', 1, 3]);
  assert.equal(P.judge([v(0), v(0), v(0), v(0)], 0).signal, 0);
});

test('中斷接續：只補沒做完的；題目改過或最後一行寫壞都會重問', async () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'panel-')), 'c.jsonl');
  const units = P.toUnits(all.filter(r => r.kind === 'reading').slice(0, 40));
  let calls = 0;
  const base = fakeModel(units, 1);
  const opts = ask => ({ models: ['a', 'b'], rounds: 1, askFor: () => ask, checkpoint: file });
  const broken = async x => { if (++calls > 5) throw new Error('Model API returned HTTP 401'); return base(x); };
  const first = await P.runPanel(units, opts(broken));
  assert.ok(first.stopped, '連續失敗要提前停');
  assert.equal(first.calls.length, 5);
  fs.appendFileSync(file, '{"unit":"寫到一半');
  calls = 0;
  const counted = async x => { calls++; return base(x); };
  const second = await P.runPanel(units, opts(counted));
  assert.equal(calls, units.length * 2 - 5);
  assert.equal(second.calls.length, units.length * 2);
  calls = 0;
  await P.runPanel(units, opts(counted));
  assert.equal(calls, 0);
  const edited = [{ ...units[0], rows: units[0].rows.map((r, i) => (i ? r : { ...r, stem: r.stem + ' ' })) }, ...units.slice(1)];
  const again = fakeModel(edited, 1);
  await P.runPanel(edited, opts(async x => { calls++; return again(x); }));
  assert.equal(calls, 2);
});

test('全庫報告：票數不齊的題列為未完成，不當成沒問題', () => {
  const rows = all.slice(0, 3);
  const v = a => ({ model: 'm', answer: a, also: [] });
  const votes = new Map([[rows[0].id, [v(0), v(0)]], [rows[1].id, [v(1), v(1)]], [rows[2].id, [v(0)]]]);
  const r = P.reviewBank(rows, votes, { threshold: 2, total: 2 });
  assert.deepEqual([r.reviewed, r.flagged.map(f => f.id), r.incomplete], [2, [rows[1].id], [rows[2].id]]);
});

test('打亂：可重現，不同輪次順序不同', () => {
  assert.deepEqual(permutation(10, 'x'), permutation(10, 'x'));
  assert.notDeepEqual(permutation(10, 'x|0'), permutation(10, 'x|1'));
  assert.deepEqual(permutation(10, 'x').sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
});
