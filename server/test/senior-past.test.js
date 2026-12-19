/*
 * 高三歷屆（學測／指考）練習頁煙霧測試：
 * 先驗資料本身（題數、答案長度、qpage 長度、答案字母是否落在該大題的選項範圍內），
 * 再用 jsdom 載入 past-senior.html，實際照官方答案作答一次，確認滿分與批改文字正確。
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch { /* 沒裝 jsdom 就略過 jsdom 測試 */ }

const ROOT = path.join(__dirname, '..', '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const LETTERS = 'ABCDEFGHIJKL';

function loadExams() {
  const src = read('assets/past-exams-senior.js').replace('const pastSeniorExams', 'globalThis.__exams');
  eval(src);
  return globalThis.__exams;
}

test('歷屆資料：題數、答案長度與選項範圍一致', () => {
  const exams = loadExams();
  assert.strictEqual(exams.filter(e => e.exam === 'gsat').length, 5, '學測應有 5 份');
  assert.strictEqual(exams.filter(e => e.exam === 'ast').length, 18, '指考應有 18 份');
  for (const exam of exams) {
    const where = `${exam.exam}${exam.year}`;
    assert.strictEqual(exam.answers.length, exam.items, `${where} 答案長度應等於題數`);
    assert.strictEqual(exam.qpage.length, exam.items, `${where} qpage 長度應等於題數`);
    assert.ok(exam.pages > 0, `${where} 應有頁數`);
    assert.ok(exam.qpage.every(p => p >= 1 && p <= exam.pages), `${where} qpage 應落在頁數範圍內`);
    for (let n = 1; n <= exam.items; n++) {
      const range = exam.choiceRanges.find(([from, to]) => n >= from && n <= to);
      assert.ok(range, `${where} 第 ${n} 題找不到選項範圍`);
      const allowed = LETTERS.slice(0, range[2]);
      assert.ok(allowed.includes(exam.answers[n - 1]), `${where} 第 ${n} 題答案 ${exam.answers[n - 1]} 不在 ${allowed} 內`);
    }
    if (exam.mixed) {
      const allowed = LETTERS.slice(0, exam.mixed.options);
      assert.ok([...exam.mixed.answer].every(c => allowed.includes(c)), `${where} 混合題答案超出選項範圍`);
    }
  }
});

test('歷屆資料：文意選填與篇章結構不重複用字母', () => {
  for (const exam of loadExams()) {
    for (const [from, to, count] of exam.choiceRanges) {
      if (count <= 4) continue; // 只有選填型大題才有不重複的限制
      const seg = exam.answers.slice(from - 1, to);
      assert.strictEqual(new Set(seg).size, seg.length, `${exam.exam}${exam.year} 第 ${from}-${to} 題有重複字母：${seg}`);
    }
  }
});

test('題本截圖檔案齊全', () => {
  for (const exam of loadExams()) {
    const dir = path.join(ROOT, 'papers-senior', exam.exam, String(exam.year).padStart(3, '0'));
    assert.ok(fs.existsSync(dir), `缺少題本資料夾 ${dir}`);
    for (let page = 1; page <= exam.pages; page++) {
      const file = path.join(dir, `p${String(page).padStart(2, '0')}.webp`);
      assert.ok(fs.existsSync(file), `缺少題本截圖 ${file}`);
    }
  }
});

async function boot() {
  const dom = new JSDOM(read('past-senior.html'), {
    url: 'https://zysbot.github.io/g9-eng-mock/past-senior.html',
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  const { window } = dom;
  window.eval([
    'assets/past-exams-senior.js', 'assets/past-senior-explanations.js',
    'assets/past-stats-senior.js', 'assets/past-senior.js'
  ].map(read).join('\n;\n'));
  window.__close = () => dom.window.close();
  return window;
}

function openPaper(window, kind, year) {
  const { document } = window;
  document.querySelector('#pastExam').value = kind;
  document.querySelector('#pastExam').dispatchEvent(new window.Event('change'));
  document.querySelector('#pastYear').value = String(year);
  document.querySelector('#pastSetup').dispatchEvent(new window.Event('submit'));
}

function answerAll(window, pick) {
  const rows = [...window.document.querySelectorAll('.past-row')];
  for (const row of rows) {
    const num = Number(row.dataset.num);
    for (const letter of pick(num)) {
      const input = row.querySelector(`.past-options input[value="${letter}"]`);
      input.checked = true;
      input.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
  }
  return rows.length;
}

test('學測 115：照官方答案作答可得滿分', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot();
  t.after(() => window.__close());
  const exam = loadExams().find(e => e.exam === 'gsat' && e.year === 115);
  openPaper(window, 'gsat', 115);
  assert.strictEqual(window.document.querySelectorAll('.past-explanation:not([hidden])').length, 0, '交卷前不可顯示解說');
  const rows = answerAll(window, num => num === exam.mixed.q ? [...exam.mixed.answer] : [exam.answers[num - 1]]);
  assert.strictEqual(rows, exam.items + 1, '學測應有 46 題加 1 題混合題');
  window.document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
  assert.match(window.document.querySelector('#pastScore').textContent, /答對 47 \/ 47 題/);
  assert.strictEqual(window.document.querySelectorAll('.past-wrong').length, 0);
  assert.match(window.document.querySelector('#pastCompare').textContent, /頂標 13/);
  const notes = [...window.document.querySelectorAll('.past-explanation:not([hidden])')];
  assert.strictEqual(notes.length, 46, '第 1～46 題都應顯示解說');
  for (const note of notes) {
    const num = Number(note.closest('.past-row').dataset.num);
    assert.ok(note.textContent.startsWith('本站解說　' + exam.answers[num - 1] + '｜'));
  }
  assert.ok(window.document.querySelector('.past-row[data-num="49"] .past-explanation').hidden);
});

test('學測 115：只看錯題仍可閱讀該題解說，重做後隱藏', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot();
  t.after(() => window.__close());
  const exam = loadExams().find(e => e.exam === 'gsat' && e.year === 115);
  openPaper(window, 'gsat', 115);
  const { document } = window;
  answerAll(window, num => num === 32 ? ['D'] : num === exam.mixed.q ? [...exam.mixed.answer] : [exam.answers[num - 1]]);
  document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
  const wrong = document.querySelector('#pastOnlyWrong');
  wrong.checked = true;
  wrong.dispatchEvent(new window.Event('change'));
  const rows = [...document.querySelectorAll('.past-row:not([hidden])')];
  assert.strictEqual(rows.length, 1);
  assert.strictEqual(rows[0].dataset.num, '32');
  assert.match(rows[0].querySelector('.past-explanation').textContent, /E｜/);
  document.querySelector('#pastRetry').click();
  assert.strictEqual(document.querySelectorAll('.past-explanation:not([hidden])').length, 0);
});

test('指考 110：題數、選項數與批改文字正確', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot();
  t.after(() => window.__close());
  const exam = loadExams().find(e => e.exam === 'ast' && e.year === 110);
  openPaper(window, 'ast', 110);
  const { document } = window;
  assert.strictEqual(document.querySelectorAll('.past-row').length, 51, '指考應有 51 題');
  // 文意選填 21-30 是 12 選 1，篇章結構 31-35 是 6 選 1，其餘 4 選 1
  const optCount = num => document.querySelector(`.past-row[data-num="${num}"]`).querySelectorAll('.past-options input').length;
  assert.strictEqual(optCount(5), 4);
  assert.strictEqual(optCount(21), 12);
  assert.strictEqual(optCount(31), 6);
  assert.strictEqual(optCount(40), 4);
  // 故意答錯第 1 題，其餘照答案
  const wrong = exam.answers[0] === 'A' ? 'B' : 'A';
  answerAll(window, num => [num === 1 ? wrong : exam.answers[num - 1]]);
  document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
  assert.match(document.querySelector('#pastScore').textContent, /答對 50 \/ 51 題/);
  const first = document.querySelector('.past-row[data-num="1"]');
  assert.ok(first.classList.contains('past-wrong'));
  assert.match(first.querySelector('.past-correction').textContent, new RegExp(`正解 ${exam.answers[0]}`));
});

test('官方統計：資料與試題結構對齊，且只涵蓋有公布的年度', () => {
  const src = read('assets/past-stats-senior.js').replace('const pastSeniorStats', 'globalThis.__stats');
  eval(src);
  const stats = globalThis.__stats;
  const exams = loadExams();
  assert.deepStrictEqual(Object.keys(stats.gsat).map(Number), [111, 112, 113, 114, 115]);
  assert.deepStrictEqual(Object.keys(stats.ast).map(Number), [104, 105, 106, 107, 108, 109, 110]);
  for (const kind of ['gsat', 'ast']) {
    for (const [year, entry] of Object.entries(stats[kind])) {
      const exam = exams.find(e => e.exam === kind && e.year === Number(year));
      const where = `${kind}${year}`;
      assert.ok(exam, `${where} 應有對應的歷屆試題`);
      assert.strictEqual(entry.p.length, exam.items, `${where} 答對率筆數應等於題數`);
      assert.strictEqual(entry.d.length, exam.items, `${where} 鑑別度筆數應等於題數`);
      for (let n = 1; n <= exam.items; n++) {
        assert.ok(entry.p[n - 1] > 0 && entry.p[n - 1] < 1, `${where} 第 ${n} 題答對率應為 0~1 小數`);
        const range = exam.choiceRanges.find(([from, to]) => n >= from && n <= to);
        for (const key of ['optAll', 'optHigh', 'optLow']) {
          assert.strictEqual(entry[key][n - 1].length, range[2], `${where} 第 ${n} 題 ${key} 選項數應為 ${range[2]}`);
        }
        // 對齊不變式：正解選項的「全體選答率」必須等於該題答對率（原始文件四捨五入容許 1 個百分點）。
        // 這同時驗證了兩張官方表格的解析結果彼此一致、且與試題答案對得起來。
        const keyed = LETTERS.indexOf(exam.answers[n - 1]);
        const gap = Math.abs(entry.optAll[n - 1][keyed] - entry.p[n - 1] * 100);
        assert.ok(gap <= 1,
          `${where} 第 ${n} 題正解 ${exam.answers[n - 1]} 的選答率 ${entry.optAll[n - 1][keyed]}% 與答對率 ${entry.p[n - 1] * 100}% 不一致`);
      }
      if (exam.mixed) {
        assert.ok(entry.mixed, `${where} 應有混合題統計`);
        assert.strictEqual(entry.mixed.q, exam.mixed.q);
        assert.strictEqual(entry.mixed.optAll.length, exam.mixed.options);
        assert.deepStrictEqual(entry.mixed.keys, [...exam.mixed.answer].map(l => LETTERS.indexOf(l)),
          `${where} 混合題標星的選項應恰為官方正解 ${exam.mixed.answer}`);
      }
    }
  }
});

test('學測 115：交卷後每題顯示官方答對率與鑑別度', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot();
  t.after(() => window.__close());
  const exam = loadExams().find(e => e.exam === 'gsat' && e.year === 115);
  openPaper(window, 'gsat', 115);
  assert.strictEqual(window.document.querySelectorAll('.past-stat:not([hidden])').length, 0, '交卷前不可顯示統計');
  answerAll(window, num => num === exam.mixed.q ? [...exam.mixed.answer] : [exam.answers[num - 1]]);
  window.document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
  const shown = [...window.document.querySelectorAll('.past-stat:not([hidden])')];
  assert.strictEqual(shown.length, 47, '47 題都應顯示統計列');
  const first = window.document.querySelector('.past-row[data-num="1"] .past-stat');
  assert.match(first.textContent, /全國答對率 57%（中等）/);
  assert.match(first.textContent, /鑑別度 0\.54/);
  const hard = window.document.querySelector('.past-row[data-num="10"] .past-stat');
  assert.match(hard.textContent, /全國答對率 24%（全國最難一類）/);
});

test('指考 093：官方未公布統計時不顯示統計列，並在說明中告知', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot();
  t.after(() => window.__close());
  const exam = loadExams().find(e => e.exam === 'ast' && e.year === 93);
  openPaper(window, 'ast', 93);
  assert.match(window.document.querySelector('#seniorResultNote').textContent, /未公布（或僅有掃描檔）逐題統計/);
  answerAll(window, num => [exam.answers[num - 1]]);
  window.document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
  assert.strictEqual(window.document.querySelectorAll('.past-stat:not([hidden])').length, 0, '無資料年度不應顯示統計列');
});
