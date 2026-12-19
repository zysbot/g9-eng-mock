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
    'assets/past-exams-senior.js', 'assets/past-senior-explanations.js', 'assets/past-senior.js'
  ].map(read).join('\n;\n'));
  window.__close = () => dom.window.close();
  return window;
}

function openPaper(window, kind, year) {
  const { document } = window;
  document.querySelector('#pastExam').value = kind;
  document.querySelector('#pastExam').dispatchEvent(new window.Event('change'));
  document.querySelector('#pastYear').value = String(year);
  document.querySelector('#pastYear').dispatchEvent(new window.Event('change'));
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
  assert.strictEqual(notes.length, 47, '第 1～46 題及第 49 題都應顯示解說');
  for (const note of notes) {
    const num = Number(note.closest('.past-row').dataset.num);
    assert.ok(note.textContent.startsWith('本站解說　' + (num === exam.mixed.q ? exam.mixed.answer : exam.answers[num - 1]) + '｜'));
  }
  assert.ok(!window.document.querySelector('.past-row[data-num="49"] .past-explanation').hidden);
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

// 093–097 答案 PDF 包含多個科目，必須選英文考科頁，不得混入國文答案。
test("早期指考：依官方英文考科完整答案表校驗", () => {
  const official = {
    93: "BABDCDBBAADBCDAACDBBCABCDBACDBGCEAJBFDHIDBEACDACCBDBBACC",
    94: "CADCDCBDCBBACBDBCDBAACBDABDCACFAJICDHGEBCBEADCDBCDABCDBA",
    95: "DBBDBAABCACBADBACCBAACBDCCCABDABEHIDCJGFCEADBCDBDCDABACD",
    96: "CBACDDBABDBCABACBCADBBDCACDCABEBGCDIFJAHBDAECDDACADBBCDD",
    97: "DBADBABCCDDCBDACDAACACBDABABCDCHGDFBJIEAAEDCBDADADCBCCBB",
  };
  for (const e of loadExams().filter(x => x.exam === "ast" && x.year <= 97)) {
    assert.strictEqual(e.answers, official[e.year]);
  }
  const e93 = loadExams().find(x => x.exam === "ast" && x.year === 93);
  assert.strictEqual(e93.groups[0][0], 16);
});

for (const entry of loadExams().filter(e => e.exam === 'gsat' && e.year !== 115)) {
  test(`學測 ${entry.year}：全部 47 題答案與解說吻合`, { skip: !JSDOM }, async t => {
    const window = await boot();
    t.after(() => window.__close());
    openPaper(window, 'gsat', entry.year);
    const {document} = window;
    assert.strictEqual(document.querySelectorAll('.past-explanation:not([hidden])').length, 0);
    assert.match(document.querySelector('#pastMeta').textContent, /本站解說 47 \/ 47 題/);
    answerAll(window, n => n === entry.mixed.q ? [...entry.mixed.answer] : [entry.answers[n-1]]);
    document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
    assert.match(document.querySelector('#pastScore').textContent, /答對 47 \/ 47 題/);
    const notes = [...document.querySelectorAll('.past-explanation:not([hidden])')];
    assert.strictEqual(notes.length, 47);
    for (const note of notes) {
      const num = Number(note.closest('.past-row').dataset.num);
      const key = num === entry.mixed.q ? entry.mixed.answer : entry.answers[num-1];
      assert.ok(note.textContent.startsWith('本站解說　'+key+'｜'));
    }
  });
}

for (const entry of loadExams().filter(e => e.exam === 'ast')) {
  test(`指考 ${entry.year}：全部 ${entry.items} 題答題與解說吻合`, { skip: !JSDOM }, async t => {
    const window = await boot();
    t.after(() => window.__close());
    openPaper(window, 'ast', entry.year);
    const {document} = window;
    assert.strictEqual(document.querySelectorAll('.past-explanation:not([hidden])').length, 0);
    assert.ok(document.querySelector('#pastMeta').textContent.includes(`本站解說 ${entry.items} / ${entry.items} 題`));
    answerAll(window, n => [entry.answers[n-1]]);
    document.querySelector('#pastAnswerForm').dispatchEvent(new window.Event('submit'));
    assert.ok(document.querySelector('#pastScore').textContent.includes(`答對 ${entry.items} / ${entry.items} 題`));
    const notes = [...document.querySelectorAll('.past-explanation:not([hidden])')];
    assert.strictEqual(notes.length, entry.items);
    for (const note of notes) {
      const num = Number(note.closest('.past-row').dataset.num);
      assert.ok(note.textContent.startsWith('本站解說　'+entry.answers[num-1]+'｜'));
    }
  });
}

test('全部 23 份正考卷的本站解說皆完整、對應官方答案', () => {
  const notesByExam = eval(read('assets/past-senior-explanations.js') + '\npastSeniorExplanations');
  let total = 0;
  for (const entry of loadExams()) {
    const notes = notesByExam[entry.exam][entry.year];
    const keys = [...entry.answers, ...(entry.mixed ? [entry.mixed.answer] : [])];
    assert.strictEqual(notes.filter(Boolean).length, keys.length);
    for (let i = 0; i < keys.length; i++) {
      const note = notes[i === entry.items && entry.mixed ? entry.mixed.q - 1 : i];
      assert.ok(note.startsWith(keys[i] + '｜') && note.length >= 12, `${entry.exam} ${entry.year} 第 ${i+1} 項缺少有效解析`);
      total++;
    }
  }
  assert.strictEqual(total, 1178);
});
