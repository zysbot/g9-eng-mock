'use strict';
/*
 * 試測資料管道：固定卷 → 瀏覽器作答碼 → pilot-collect.js → pilot-stats.js。
 *
 * 守住三件事：
 *   1. 20 份試測卷剛好涵蓋 1020 題各一次，而且與目前建置產物一致（題庫改了選項卻沒重產卷，
 *      舊作答字母就會對錯答案鍵，統計會靜悄悄地算錯）。
 *   2. 作答碼從編碼、夾在雜亂文字裡、到收集成 CSV，最後 pilot-stats 算出的通過率要和
 *      模擬作答一致。
 *   3. 抄錯、舊版、題庫已變、重複貼上的作答碼都要被擋下或合併，不能混進資料。
 * 最後一支用 jsdom 跑真正的網頁流程；沒裝 jsdom 時略過。
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const pilotCode = require('../../assets/pilot-code');
const pilotForms = require('../../assets/pilot-forms');
const { build, next } = require('../../tools/pilot-forms');
const { collect, toCsv } = require('../../tools/pilot-collect');
const { answerKeys, summarize } = require('../../tools/pilot-stats');
const { extract } = require('../../tools/audit/extract-bank');

const ROOT = path.join(__dirname, '..', '..');

function bankItems() {
  const sandbox = {};
  Function('window', fs.readFileSync(path.join(ROOT, 'data', 'bank-senior.js'), 'utf8'))(sandbox);
  const map = new Map();
  for (const volume of sandbox.BANK_SENIOR.vols) {
    for (const entries of Object.values(volume)) {
      if (!Array.isArray(entries)) continue;
      for (const entry of entries) {
        if (entry.b) entry.b.forEach((item, n) => map.set(`${entry.i}-${n}`, item.o));
        else map.set(entry.i, entry.o);
      }
    }
  }
  return map;
}

function codeFor(form, choices, nonce = pilotCode.nonce()) {
  const options = bankItems();
  const fp = pilotCode.fingerprint(form.ids.map(id => [id, options.get(id)]));
  return pilotCode.encode({ version: pilotForms.version, form: form.key, fp, nonce, choices });
}

test('試測卷：20 份涵蓋高三 1020 題各一次，與建置產物一致', () => {
  assert.equal(pilotForms.forms.length, 20);
  const ids = pilotForms.forms.flatMap(form => form.ids);
  assert.equal(ids.length, 1020);
  assert.equal(new Set(ids).size, 1020, '同一題不能出現在兩份卷');
  assert.deepEqual([...ids].sort(), extract('senior').map(row => row.id).sort());
  for (const form of pilotForms.forms) {
    assert.ok(form.ids.length >= 49 && form.ids.length <= 53, `${form.key} 有 ${form.ids.length} 題`);
    assert.ok(new Set(form.ids.map(id => id.slice(0, 2))).size === 5, `${form.key} 應混有英文1～5`);
  }
  // 與重新產生的結果逐字相同；不同就要跑 node tools/pilot-forms.js（版本號會 +1）。
  assert.deepEqual(next(pilotForms), pilotForms, 'assets/pilot-forms.js 過期了');
});

test('試測卷：題庫改了某題的選項，重新產生時版本號 +1', () => {
  const sandbox = {};
  Function('window', fs.readFileSync(path.join(ROOT, 'data', 'bank-senior.js'), 'utf8'))(sandbox);
  const bank = sandbox.BANK_SENIOR;
  bank.vols[0].phrase[0].o = [...bank.vols[0].phrase[0].o].reverse();
  const changed = next(pilotForms, bank);
  assert.equal(changed.version, pilotForms.version + 1);
  assert.notEqual(changed.forms.find(f => f.ids.includes(bank.vols[0].phrase[0].i)).fp,
    pilotForms.forms.find(f => f.ids.includes(bank.vols[0].phrase[0].i)).fp);
});

test('試測資料：作答碼夾在雜亂文字裡也能收齊，pilot-stats 算出的通過率與模擬一致', () => {
  const form = pilotForms.forms[6];
  const keys = answerKeys('senior');
  const correct = form.ids.map(id => pilotCode.LETTERS.indexOf(keys.get(id).letter));
  // 4 位學生：第 k 位只答對前 k/4 的題目，其餘選一個錯的選項。
  const students = [1, 2, 3, 4].map(k => correct.map((right, n) =>
    n < Math.round(form.ids.length * k / 4) ? right : (right + 1) % form.options[n]));
  const text = students.map((choices, i) => `第${i + 1}位：${codeFor(form, choices)}（已交）`).join('\n聊天室雜訊\n');
  const res = collect(text);
  assert.equal(res.rejected.length, 0, JSON.stringify(res.rejected));
  const data = res.forms.get(form.key);
  assert.equal(data.rows.length, 4);

  const file = path.join(os.tmpdir(), `pilot-${process.pid}.csv`);
  fs.writeFileSync(file, toCsv(data));
  try {
    const stats = summarize(file, 'senior');
    assert.equal(stats.n, 4);
    stats.items.forEach((item, n) => {
      const expected = students.filter(choices => choices[n] === correct[n]).length / 4;
      assert.equal(item.p, expected, `${item.id} 的通過率`);
    });
  } finally {
    fs.unlinkSync(file);
  }
});

test('試測資料：抄錯、舊版、題庫已變、重複貼上都要分清楚', () => {
  const form = pilotForms.forms[0];
  const choices = form.ids.map(() => 0);
  const good = codeFor(form, choices, 'aaaa');
  const typo = good.replace(/-A([A-J]+)-(\w{4})$/, '-B$1-$2');
  const cut = good.slice(0, 30);
  const oldVersion = pilotCode.encode({ version: pilotForms.version + 7, form: form.key, fp: form.fp, nonce: 'bbbb', choices });
  const staleFp = pilotCode.encode({ version: pilotForms.version, form: form.key, fp: 'zzzzz', nonce: 'cccc', choices });
  const conflict = codeFor(form, form.ids.map(() => 1), 'aaaa');
  const res = collect([good, good, typo, cut, oldVersion, staleFp, conflict].join('\n'));
  assert.equal(res.forms.get(form.key).rows.length, 1);
  assert.equal(res.duplicates, 1);
  const reasons = res.rejected.map(r => r.reason).join('\n');
  assert.match(reasons, /檢查碼不符/);
  assert.match(reasons, /格式不完整/);
  assert.equal(res.rejected.length, 5, reasons);
  assert.match(reasons, /已停用/);
  assert.match(reasons, /選項指紋與目前題庫不符/);
  assert.match(reasons, /同一個作答序號出現兩組不同答案/);
});

test('試測資料：選項數超出該題範圍、題數不符都會被擋', () => {
  const form = pilotForms.forms[0];
  const phrase = form.ids.findIndex((_, n) => form.options[n] === 4);
  const choices = form.ids.map(() => 0);
  choices[phrase] = 8; // I：四選一的題目不可能有
  const res = collect(codeFor(form, choices) + '\n' + codeFor(form, choices.slice(1).map(() => 0)));
  assert.equal(res.forms.size, 0);
  assert.match(res.rejected.map(r => r.reason).join('\n'), /只有 4 個選項/);
  assert.match(res.rejected.map(r => r.reason).join('\n'), /題數不符/);
});

test('試測作答碼：有題目沒作答就不能產生', () => {
  assert.throws(() => pilotCode.encode({ version: 1, form: 'F01', fp: 'abcde', nonce: 'abcd', choices: [0, undefined] }), /沒有作答/);
});

let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch { /* 沒裝 jsdom 就略過 */ }

function bootPilot(t, form, saved = {}) {
  const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
  const dom = new JSDOM(read('index.html'), {
    url: 'https://zysbot.github.io/g9-eng-mock/?pilot=' + form, runScripts: 'outside-only', pretendToBeVisual: true
  });
  const { window } = dom;
  t.after(() => window.close());
  for (const [key, value] of Object.entries(saved)) window.localStorage.setItem(key, value);
  window.matchMedia = window.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  window.scrollTo = () => {};
  window.Element.prototype.scrollIntoView = () => {};
  window.HTMLDialogElement.prototype.showModal ||= function () { this.open = true; };
  window.HTMLDialogElement.prototype.close ||= function () { this.open = false; };
  window.eval([
    'assets/live-config.js', 'data/bank.js', 'data/bank-senior.js', 'assets/past-stats.js', 'assets/focus-practice.js',
    'assets/review-packet.js', 'assets/pilot-code.js', 'assets/pilot-forms.js', 'assets/app.js'
  ].map(read).join('\n;\n'));
  window.document.dispatchEvent(new window.Event('DOMContentLoaded'));
  return window;
}

const pick = (document, qid) => document.querySelector(`[data-qid="${qid}"] .opts button:not([disabled])`).click();

test('網頁：試測卷全部作答交卷後，作答碼能被收集工具接受', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const { document } = bootPilot(t, 'F03');
  const form = pilotForms.forms[2];
  assert.equal(document.querySelector('#regularSetup').hidden, true);
  assert.match(document.querySelector('#reviewSetup h2').textContent, /試測卷 F03/);
  document.querySelector('#startReview').click();
  const cards = [...document.querySelectorAll('#paper .qitem')];
  assert.deepEqual(cards.map(c => c.dataset.qid), form.ids, '畫面順序要和作答碼順序一致');
  assert.equal(document.querySelectorAll('#paper .review-id').length, 0, '試測卷不顯示題號');
  for (const card of cards) pick(document, card.dataset.qid);
  document.querySelector('#submitBtn').click();
  assert.equal(document.querySelector('#againBtn').hidden, true, '試測卷不提供重做');
  const copy = document.querySelector('#copyReview');
  assert.equal(copy.hidden, false);
  copy.click();
  const res = collect(document.querySelector('#reviewRecord').value);
  assert.equal(res.rejected.length, 0, JSON.stringify(res.rejected));
  assert.equal(res.forms.get('F03').rows.length, 1);
});

test('網頁：試測卷中途重新整理後接續作答，作答碼仍然有效', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const form = pilotForms.forms[9];
  const first = bootPilot(t, form.key);
  first.document.querySelector('#startReview').click();
  const half = form.ids.slice(0, 20);
  half.forEach(qid => pick(first.document, qid));
  first.dispatchEvent(new first.Event('pagehide'));
  const saved = Object.fromEntries(Object.keys(first.localStorage).map(key => [key, first.localStorage.getItem(key)]));
  assert.ok(Object.keys(saved).some(key => key.includes('.pilot.')), '試測暫存要另存一格');

  const { document } = bootPilot(t, form.key, saved);
  assert.equal(document.querySelector('#resumeBlock').hidden, false);
  assert.match(document.querySelector('#draftDetail').textContent, /試測卷.*20 題/);
  document.querySelector('#resumeExam').click();
  const answered = [...document.querySelectorAll('#paper .qitem')].filter(card => card.querySelector('[aria-pressed="true"]'));
  assert.equal(answered.length, 20);
  form.ids.slice(20).forEach(qid => pick(document, qid));
  document.querySelector('#submitBtn').click();
  document.querySelector('#copyReview').click();
  const res = collect(document.querySelector('#reviewRecord').value);
  assert.equal(res.rejected.length, 0, JSON.stringify(res.rejected));
  assert.equal(res.forms.get(form.key).rows.length, 1);
});
