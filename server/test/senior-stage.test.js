/*
 * 雙學制煙霧測試：用 jsdom 載入 index.html，分別以國三與高三啟動，
 * 檢查題型按鈕、範圍卡、單冊選單有正確產生，並實際出一份混合模考長回合、
 * 全部作答後交卷，確認題數與分項名稱符合該學制的設計。
 * jsdom 是開發用相依套件（npm install --no-save jsdom），CI 若沒安裝會自動略過。
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch { /* 沒裝 jsdom 就略過 */ }

const ROOT = path.join(__dirname, '..', '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');

async function boot(stage) {
  const dom = new JSDOM(read('index.html'), {
    url: 'https://zysbot.github.io/g9-eng-mock/?stage=' + stage,
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  const { window } = dom;
  window.matchMedia = window.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  window.scrollTo = () => {};
  window.Element.prototype.scrollIntoView = () => {};
  // 一次 eval 全部腳本：間接 eval 的 const 不會留在全域，分開跑會讓 app.js 看不到 focusPractice。
  window.eval([
    'assets/live-config.js', 'data/bank.js', 'data/bank-senior.js',
    'assets/past-stats.js', 'assets/focus-practice.js', 'assets/review-packet.js', 'assets/app.js'
  ].map(read).join('\n;\n'));
  window.document.dispatchEvent(new window.Event('DOMContentLoaded'));
  window.__close = () => dom.window.close();
  return window;
}

function answerEverything(window) {
  // 選項是按鈕不是 radio：每題點第一個選項，模擬「全部寫完」。
  const items = [...window.document.querySelectorAll('#paper .qitem')];
  for (const item of items) item.querySelector('.opts button')?.click();
  return items.length;
}

test('國三：題型與範圍維持原本的六冊設定', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot('junior');
  t.after(() => window.__close());
  const modes = [...window.document.querySelectorAll('#modeRow .chip')].map(b => b.dataset.mode);
  assert.deepStrictEqual(modes, ['mock', 'phrase', 'grammar', 'cloze', 'reading']);
  assert.strictEqual(window.document.querySelectorAll('.range-card').length, 5);
  assert.strictEqual(window.document.querySelectorAll('#single option').length, 7);
  assert.match(window.document.querySelector('.brand-text').textContent, /國三/);
  assert.strictEqual(window.document.querySelector('#pastLink').hidden, false);
});

test('高三：題型多出文意選填與篇章結構，範圍只到英文5', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot('senior');
  t.after(() => window.__close());
  const modes = [...window.document.querySelectorAll('#modeRow .chip')].map(b => b.dataset.mode);
  assert.deepStrictEqual(modes, ['mock', 'phrase', 'grammar', 'cloze', 'wordbank', 'structure', 'reading']);
  assert.strictEqual(window.document.querySelectorAll('.range-card').length, 4);
  assert.strictEqual(window.document.querySelectorAll('#single option').length, 6);
  assert.match(window.document.querySelector('.brand-text').textContent, /高三/);
  assert.strictEqual(window.document.querySelector('#pastLink').hidden, false);
  assert.strictEqual(window.document.querySelector('#pastLink').getAttribute('href'), 'past-senior.html');
  assert.strictEqual(window.document.querySelector('#liveBlock').hidden, true);
});

test('高三：長回合照學測配題並能交卷', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot('senior');
  t.after(() => window.__close());
  const { document } = window;
  document.querySelector('.range-card[data-max="5"]').click();
  document.querySelector('#modeRow .chip[data-mode="mock"]').click();
  document.querySelector('#sizeRow .chip[data-size="full"]').click();
  document.querySelector('#startBtn').click();

  const titles = [...document.querySelectorAll('#paper .sec-title, #paper h2')].map(h => h.textContent);
  for (const section of ['詞彙與搭配詞', '綜合測驗', '文意選填', '篇章結構', '閱讀測驗']) {
    assert.ok(titles.some(t => t.includes(section)), `應有${section}大題：` + titles.join(' / '));
  }
  // 真卷沒有獨立的語法大題，語法考在詞彙題與綜合測驗裡，所以模考不配語法題。
  assert.ok(!titles.some(t => t.includes('語法與句構')), '模考不應出現語法大題：' + titles.join(' / '));

  const answered = answerEverything(window);
  // 學測第壹部分是 46 題（詞彙 10＋綜合 10＋文意選填 10＋篇章結構 4＋閱讀 12）。
  // 本站篇章結構題庫目前每篇 5 格（指考規格），所以多 1 題；改寫成 4 格後這裡要改回 46。
  assert.strictEqual(answered, 47, '照學測配題應為 47 題（篇章結構暫為 5 格），實際為 ' + answered);

  document.querySelector('#submitBtn').click();
  assert.strictEqual(document.querySelector('#resultView').hidden, false, '交卷後應顯示成績頁');
  assert.match(document.querySelector('#scoreDetail').textContent, /\d/);
});

test('兩個學制的作答紀錄分開保存', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot('senior');
  t.after(() => window.__close());
  const { document } = window;
  document.querySelector('#modeRow .chip[data-mode="grammar"]').click();
  document.querySelector('#sizeRow .chip[data-size="short"]').click();
  document.querySelector('#startBtn').click();
  answerEverything(window);
  document.querySelector('#submitBtn').click();
  const keys = Object.keys(window.localStorage);
  assert.ok(keys.some(k => k.startsWith('g9em.s1')), '高三紀錄應寫在 g9em.s1：' + keys.join(','));
  assert.ok(!keys.includes('g9em.v1'), '高三不應寫入國三的 g9em.v1：' + keys.join(','));
});

for (const stage of ['junior', 'senior']) {
  test(`${stage}：找漏答與續答可回到原題，保留選項及題號`, { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
    const window = await boot(stage);
    t.after(() => window.__close());
    const $ = selector => window.document.querySelector(selector);
    $('#modeRow [data-mode="reading"]').click();
    $('#startBtn').click();
    const second = () => window.document.querySelectorAll('#paper .qitem')[1];
    assert.strictEqual(second().querySelector('.qnum').textContent, '2');
    second().querySelector('.opt[data-i="2"]').click();
    const id = second().dataset.qid;
    $('#quitBtn').click();
    $('#resumeExam').click();
    assert.strictEqual(second().dataset.qid, id);
    assert.strictEqual(second().querySelector('.opt[aria-pressed=true]').dataset.i, '2');
    assert.strictEqual(window.document.activeElement, second().querySelector('.qtext'));
    $('#submitBtn').click();
    assert.match($('#notice').textContent, /已跳到第 1 題/);
    assert.strictEqual($('#resultView').hidden, true);
  });
}

test('文意選填：整篇共用一個選項池，每個字只用一次', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const ROOT = path.join(__dirname, '..', '..');
  const window = {};
  Function('window', fs.readFileSync(path.join(ROOT, 'data/bank-senior.js'), 'utf8'))(window);
  let passages = 0;
  for (const volume of window.BANK_SENIOR.vols) {
    const src = require(path.join(ROOT, 'content', `s${volume.vol}.js`));
    for (const [pi, group] of (volume.wordbank || []).entries()) {
      passages++;
      const where = group.i;
      const authored = src.wordbank[pi];
      assert.strictEqual(group.b.length, authored.pool.length,
        `${where} 空格數應等於選項池字數`);
      // 同一篇的每一格都要看到同樣順序的選項，否則 A 在不同格會指到不同的字
      const order = JSON.stringify(group.b[0].o);
      for (const item of group.b) {
        assert.strictEqual(JSON.stringify(item.o), order, `${where} 各格的選項順序必須一致`);
      }
      assert.deepStrictEqual([...group.b[0].o].sort(), [...authored.pool].sort(),
        `${where} 選項池內容應與原稿一致`);
      // 每個字只能當一次正解
      const keys = authored.items.map(it => group.b[0].o.indexOf(authored.pool[it.ans]));
      assert.ok(keys.every(k => k >= 0), `${where} 有正解不在選項池裡`);
      assert.strictEqual(new Set(keys).size, keys.length, `${where} 有兩格指到同一個字`);
      // 文章空格數也要對得上
      const blanks = (group.p.match(/__\d+__/g) || []);
      assert.strictEqual(blanks.length, group.b.length, `${where} 文章空格數與題數不符`);
    }
  }
  assert.ok(passages >= 2, '至少要有兩篇文意選填，目前 ' + passages);
});

test('每一冊都湊得出完整的學測形狀模考', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const ROOT = path.join(__dirname, '..', '..');
  const window = {};
  Function('window', fs.readFileSync(path.join(ROOT, 'data/bank-senior.js'), 'utf8'))(window);
  // 長回合每冊至少要有的量：詞彙 10 題、綜合測驗 2 篇、文意選填 1 篇、篇章結構 1 篇、閱讀 3 篇。
  const need = { phrase: 10, cloze: 2, wordbank: 1, structure: 1, reading: 3 };
  for (const volume of window.BANK_SENIOR.vols) {
    for (const [kind, least] of Object.entries(need)) {
      const have = kind === 'phrase'
        ? (volume[kind] || []).length
        : (volume[kind] || []).length;
      assert.ok(have >= least,
        `英文${volume.vol} 的 ${kind} 只有 ${have}，長回合需要 ${least}`);
    }
  }
});
