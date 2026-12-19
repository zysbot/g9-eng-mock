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

test('高三：題型多出篇章結構，範圍只到英文5', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot('senior');
  t.after(() => window.__close());
  const modes = [...window.document.querySelectorAll('#modeRow .chip')].map(b => b.dataset.mode);
  assert.deepStrictEqual(modes, ['mock', 'phrase', 'grammar', 'cloze', 'structure', 'reading']);
  assert.strictEqual(window.document.querySelectorAll('.range-card').length, 4);
  assert.strictEqual(window.document.querySelectorAll('#single option').length, 6);
  assert.match(window.document.querySelector('.brand-text').textContent, /高三/);
  assert.strictEqual(window.document.querySelector('#pastLink').hidden, false);
  assert.strictEqual(window.document.querySelector('#pastLink').getAttribute('href'), 'past-senior.html');
  assert.strictEqual(window.document.querySelector('#liveBlock').hidden, true);
});

test('高三：長回合出 46 題並能交卷', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const window = await boot('senior');
  t.after(() => window.__close());
  const { document } = window;
  document.querySelector('.range-card[data-max="5"]').click();
  document.querySelector('#modeRow .chip[data-mode="mock"]').click();
  document.querySelector('#sizeRow .chip[data-size="full"]').click();
  document.querySelector('#startBtn').click();

  const titles = [...document.querySelectorAll('#paper .sec-title, #paper h2')].map(h => h.textContent);
  assert.ok(titles.some(t => t.includes('詞彙與搭配詞')), '應有詞彙大題：' + titles.join(' / '));
  assert.ok(titles.some(t => t.includes('篇章結構')), '應有篇章結構大題：' + titles.join(' / '));

  const answered = answerEverything(window);
  assert.strictEqual(answered, 46, '學測第壹部分為 46 題，實際為 ' + answered);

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

// Every compiled answer must still correspond to the original answer text,
// including grouped questions; validate the explanation and tag independently.
test('高三 460 題：各冊份量、題號及洗牌答案鍵完整', () => {
  const context = { window: {} };
  require('node:vm').runInNewContext(read('data/bank-senior.js'), context);
  const bank = context.window.BANK_SENIOR;
  const kinds = ['phrase', 'grammar', 'cloze', 'structure', 'reading'];
  const ids = new Set(), stems = new Set();
  let total = 0;
  assert.strictEqual(bank.total, 460);
  function unseal(b64, id) {
    let x = 0x811c9dc5;
    for (const c of id + '|g9em-v1') x = Math.imul(x ^ c.charCodeAt(0), 0x01000193) >>> 0;
    const bytes = Buffer.from(b64, 'base64');
    x = x || 0x9e3779b9;
    for (let i = 0; i < bytes.length; i++) {
      x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
      bytes[i] ^= (x >>> ((i % 4) * 8)) & 0xff;
    }
    return JSON.parse(bytes.toString('utf8'));
  }
  function check(id, actual, expected) {
    assert.ok(!ids.has(id), '重複題號 ' + id);
    ids.add(id);
    assert.strictEqual(new Set(actual.o).size, 4, id);
    const key = unseal(actual.s, id);
    assert.strictEqual(actual.o[key.a], expected.opts[expected.ans], id);
    assert.strictEqual(key.w, expected.why, id);
    assert.strictEqual(key.t, expected.tag, id);
    if (/^s\d+-[pg]\d+$/.test(id)) {
      assert.ok(!stems.has(actual.q), '重複單題 ' + id);
      stems.add(actual.q);
    }
    total++;
  }
  for (const volume of bank.vols) {
    const source = require('../../content/s' + volume.vol);
    assert.deepStrictEqual(kinds.map(k => volume[k].length), [20, 10, 4, 2, 8]);
    for (const kind of kinds) {
      volume[kind].forEach((entry, i) => {
        const original = source[kind][i];
        if (!entry.b) return check(entry.i, entry, original);
        assert.strictEqual(entry.b.length, kind === 'reading' ? 4 : 5);
        assert.strictEqual(entry.p, original.passage);
        entry.b.forEach((item, j) => check(entry.i + '-' + j, item, original.items[j]));
      });
    }
  }
  assert.strictEqual(total, 460);
});

async function testFreshRounds(t, single, rounds) {
  const window = await boot('senior');
  t.after(() => window.__close());
  const { document } = window;
  const $ = selector => document.querySelector(selector);
  if (single) {
    $('#single').value = String(single);
    $('#single').dispatchEvent(new window.Event('change'));
  } else {
    $('.range-card[data-max="5"]').click();
  }
  $('#modeRow [data-mode="mock"]').click();
  $('#sizeRow [data-size="full"]').click();
  $('#startBtn').click();
  const seen = new Set();
  for (let r = 1; r <= rounds; r++) {
    const items = [...document.querySelectorAll('#paper .qitem')];
    assert.strictEqual(items.length, 46);
    assert.ok(items.every(q => !q.querySelector('.explain')), '交卷前不得顯示解說');
    for (const item of items) {
      assert.ok(!seen.has(item.dataset.qid), '提前重複：' + item.dataset.qid);
      seen.add(item.dataset.qid);
      if (single) assert.ok(item.dataset.qid.startsWith('s' + single + '-'));
    }
    answerEverything(window);
    $('#submitBtn').click();
    assert.strictEqual($('#resultView').hidden, false);
    assert.match($('#roundMix').textContent, /新題 46 題 · 複習 0 題/);
    $('#reviewBtn').click();
    assert.strictEqual(document.querySelectorAll('#paper .explain').length, 46);
    $('#quitBtn').click();
    assert.strictEqual($('#resultView').hidden, false);
    if (r < rounds) $('#againBtn').click();
  }
  assert.strictEqual(seen.size, rounds * 46);
  $('#againBtn').click();
  assert.strictEqual(answerEverything(window), 46);
  $('#submitBtn').click();
  assert.match($('#roundMix').textContent, /新題 0 題 · 複習 46 題/);
}
for (let volume = 1; volume <= 5; volume++) {
  test('高三 英文' + volume + '：兩回全新 46 題，第三回複習', { skip: !JSDOM && 'jsdom 未安裝' },
    t => testFreshRounds(t, volume, 2));
}
test('高三 英文1–5：十回全新 46 題，總計 460 題，不足時複習', { skip: !JSDOM && 'jsdom 未安裝' },
  t => testFreshRounds(t, 0, 10));
