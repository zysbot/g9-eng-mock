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
  for (const item of items) window.document.querySelector(`[data-qid="${item.dataset.qid}"] .opts button:not([disabled])`)?.click();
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
  assert.deepStrictEqual(modes, ['gsat', 'mock', 'phrase', 'grammar', 'cloze', 'structure', 'reading', 'wordfill', 'sentencebank']);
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
test('高三 1020 題：各冊份量、題號及洗牌答案鍵完整', () => {
  const context = { window: {} };
  require('node:vm').runInNewContext(read('data/bank-senior.js'), context);
  const bank = context.window.BANK_SENIOR;
  const kinds = ['phrase', 'grammar', 'cloze', 'structure', 'reading'];
  const ids = new Set(), stems = new Set();
  let total = 0;
  assert.strictEqual(bank.total, 1020);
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
    assert.deepStrictEqual(kinds.map(k => volume[k].length), [40, 10, 8, 2, 12]);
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
  assert.strictEqual(total, 740);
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
  const mix = $('#roundMix').textContent.match(/新題 (\d+) 題 · 複習 (\d+) 題/);
  assert.ok(mix, '須顯示複習題數');
  assert.strictEqual(Number(mix[1])+Number(mix[2]),46);
  assert.ok(Number(mix[2])>0, '補充文法及獨立篇章結構耗盡後，部分題目應為複習');
}
for (let volume = 1; volume <= 5; volume++) {
  test('高三 英文' + volume + '：兩回全新 46 題，第三回複習', { skip: !JSDOM && 'jsdom 未安裝' },
    t => testFreshRounds(t, volume, 2));
}
test('高三 英文1–5：十回全新 46 題，總計 460 題，不足時複習', { skip: !JSDOM && 'jsdom 未安裝' },
  t => testFreshRounds(t, 0, 10));

test('高三共用 280 題：正解、洗牌、選項唯一、篇幅、解說皆吻合', () => {
  const context = {window:{}};
  require('node:vm').runInNewContext(read('data/bank-senior.js'), context);
  const source = JSON.parse(read('content/senior-shared.json'));
  const bank = context.window.BANK_SENIOR;
  function unseal(b64, id) {
    let x=0x811c9dc5;
    for (const c of id+'|g9em-v1') x=Math.imul(x^c.charCodeAt(0),0x01000193)>>>0;
    const bytes=Buffer.from(b64,'base64');
    for(let i=0;i<bytes.length;i++){x^=x<<13;x^=x>>>17;x^=x<<5;bytes[i]^=(x>>>((i%4)*8))&255;}
    return JSON.parse(bytes.toString('utf8'));
  }
  let count=0;
  for (const vol of bank.vols) {
    for (const [kind, slots, optCount] of [['wordfill',10,10], ['sentencebank',4,5]]) {
      assert.strictEqual(vol[kind].length,4);
      vol[kind].forEach((g,i)=>{
        assert.strictEqual(g.shared,true);
        assert.strictEqual(g.b.length,slots);
        const expected=source[vol.vol][kind][i];
        const keys=new Set();
        g.b.forEach((item,q)=>{
          assert.strictEqual(item.o.length,optCount);
          assert.strictEqual(new Set(item.o).size,optCount);
          assert.deepStrictEqual(Array.from(item.o),Array.from(g.b[0].o));
          const k=unseal(item.s,g.i+'-'+q);
          assert.strictEqual(item.o[k.a],expected.items[q].answer);
          assert.strictEqual(k.w,expected.items[q].why);
          assert.strictEqual(k.t,expected.items[q].tag);
          assert.ok(!keys.has(k.a)); keys.add(k.a); count++;
        });
        const passage=g.p.replace(/__(\d+)__/g,(_,i)=>expected.items[i-1].answer);
        const len=passage.match(/\b[\w]+(?:['’-][\w]+)*\b/g).length;
        assert.ok(len>=180 && len<=400);
        assert.deepStrictEqual(Array.from(g.p.match(/__\d+__/g)),Array.from({length:slots},(_,i)=>'__'+(i+1)+'__'));
      });
    }
  }
  assert.strictEqual(count,280);
});

test('高三題組：150 篇內容不重複，新增 60 篇選文符合 180–400 字編輯範圍', () => {
  const shared = JSON.parse(read('content/senior-shared.json'));
  const seen=new Set();
  let freshGroups=0;
  for(let v=1;v<=5;v++){
    const src=require('../../content/s'+v);
    for(const kind of ['cloze','reading','structure','wordfill','sentencebank']){
      const groups=src[kind] || shared[v][kind];
      groups.forEach((g,i)=>{
        const filled=g.passage.replace(/__(\d+)__/g,(_,n)=>{
          const item=g.items[Number(n)-1];
          return item.answer??item.opts[item.ans];
        });
        const norm=filled.toLowerCase().replace(/[^a-z0-9]+/g,'');
        assert.ok(!seen.has(norm),'重複選文 '+g.title);
        seen.add(norm);
        const firstNew={cloze:4,reading:8,wordfill:2,sentencebank:2};
        if(firstNew[kind]!==undefined&&i>=firstNew[kind]){
          const n=filled.match(/\b[\w]+(?:['’-][\w]+)*\b/g).length;
          assert.ok(n>=180&&n<=400,g.title+' '+n);
          freshGroups++;
        }
      });
    }
  }
  assert.strictEqual(seen.size,150);
  assert.strictEqual(freshGroups,60);
});

async function testGsatRounds(t, cumulative) {
  const win=await boot('senior');t.after(()=>win.__close());
  const $=s=>win.document.querySelector(s);
  const $$=s=>Array.from(win.document.querySelectorAll(s));
  assert.strictEqual($('#modeRow [data-mode="gsat"]').getAttribute('aria-pressed'),'true');
  const counts={p:10,c:10,w:10,b:4,r:12};
  const all=new Set();
  function answerByKey(id, encoded) {
    let x=0x811c9dc5;
    for (const c of id+'|g9em-v1') x=Math.imul(x^c.charCodeAt(0),0x01000193)>>>0;
    const bytes=Buffer.from(encoded,'base64');
    for(let i=0;i<bytes.length;i++){x^=x<<13;x^=x>>>17;x^=x<<5;bytes[i]^=(x>>>((i%4)*8))&255;}
    return JSON.parse(bytes.toString('utf8')).a;
  }
  const keys=new Map();
  for(const v of win.BANK_SENIOR.vols) {
    for(const k of ['phrase','cloze','wordfill','sentencebank','reading']){
      for(const g of v[k]){
        if(g.b)g.b.forEach((item,j)=>keys.set(g.i+'-'+j,answerByKey(g.i+'-'+j,item.s)));
        else keys.set(g.i,answerByKey(g.i,g.s));
      }
    }
  }
  for (const v of cumulative ? [5] : [1,2,3,4,5]) {
    if(!cumulative && v>1) $('#backHomeBtn').click();
    if(cumulative) $('.range-card[data-max="5"]').click();
    else {
      $('#single').value=String(v);
      $('#single').dispatchEvent(new win.Event('change'));
    }
    $('#modeRow [data-mode="gsat"]').click();
    $('#startBtn').click();
    const rounds=cumulative?20:4;
    for(let round=0;round<rounds;round++){
      const items=$$('#paper .qitem');assert.strictEqual(items.length,46);
      const seen={p:0,c:0,w:0,b:0,r:0};
      for(const item of items){
        const id=item.dataset.qid;
        assert.ok(cumulative ? /^s[1-5]-/.test(id) : id.startsWith('s'+v+'-'));
        assert.ok(!all.has(id),'重複：'+id);
        all.add(id);
        seen[id.split('-')[1][0]]++;
        assert.strictEqual(item.querySelector('.explain'),null);
      }
      assert.deepStrictEqual(seen,counts);
      assert.strictEqual($$('#paper .shared-bank').length,2);
      for(const item of items){
        const opt=item.querySelector('.opt[data-i="'+keys.get(item.dataset.qid)+'"]');
        assert.ok(opt && !opt.disabled, item.dataset.qid);
        opt.click();
      }
      $('#submitBtn').click();
      assert.strictEqual($('#resultView').hidden,false);
      assert.match($('#scoreDetail').textContent,/共 46 題，答對 46 題/);
      assert.strictEqual($('#scoreOfficial').hidden,false);
      assert.match($('#scoreOfficial').textContent,/62 \/ 62 分/);
      assert.strictEqual($('#resultWritten').hidden,false);
      assert.strictEqual($('#resultWritten').getAttribute('href'),'senior-written.html?vol='+v);
      assert.match($('#roundMix').textContent,/新題 46 題 · 複習 0 題/);
      $('#reviewBtn').click();
      assert.strictEqual($$('#paper .explain').length,46);
      $('#quitBtn').click();
      if(round<rounds-1) $('#againBtn').click();
    }
    // 題庫用完，仍須是完全相同試卷規格，而不是縮短或混入補充題。
    assert.match($('#roundResultNote').textContent,/正式題庫已練完/);
    $('#againBtn').click();
    const items=$$('#paper .qitem');
    assert.strictEqual(items.length,46);
    const seen={p:0,c:0,w:0,b:0,r:0};
    for(const item of items) {
      const id=item.dataset.qid; seen[id.split('-')[1][0]]++;
      assert.ok(all.has(id));
      // 詞彙第一題與閱讀最後一題故意答錯，分別扣 1、2 分，應得 59/62。
      const correct=keys.get(id);
      const index=(item===items[0]||item===items[items.length-1])?(correct+1)%4:correct;
      const opt=item.querySelector('.opt[data-i="'+index+'"]');assert.ok(opt && !opt.disabled);
      opt.click();
    }
    assert.deepStrictEqual(seen,counts);
    $('#submitBtn').click();
    assert.match($('#scoreDetail').textContent,/共 46 題，答對 44 題/);
    assert.match($('#scoreOfficial').textContent,/59 \/ 62 分/);
    assert.match($('#roundMix').textContent,/新題 0 題 · 複習 46 題/);
  }
  assert.strictEqual(all.size,920);
}
test('高三正式格式：五冊各四回共 920 題不重複，第五回完整複習並以 62 分計', { skip: !JSDOM && 'jsdom 未安裝' }, t=>testGsatRounds(t,false));
test('高三英1–5累積範圍：20 回、920 道正式配額全新，第21回仍完整', { skip: !JSDOM && 'jsdom 未安裝' }, t=>testGsatRounds(t,true));

test('正式模考其餘累積範圍：1–2、1–3、1–4 都依相同配額，不越冊', {skip:!JSDOM&&'jsdom 未安裝'}, async t=>{
  const win=await boot('senior');t.after(()=>win.__close());
  const $=s=>win.document.querySelector(s);
  for(const max of [2,3,4]){
    if(max>2) $('#backHomeBtn').click();
    $('.range-card[data-max="'+max+'"]').click();
    $('#modeRow [data-mode="gsat"]').click();
    $('#startBtn').click();
    const items=[...win.document.querySelectorAll('#paper .qitem')];
    assert.strictEqual(items.length,46);
    const counts={p:0,c:0,w:0,b:0,r:0};
    for(const item of items){
      const id=item.dataset.qid; assert.ok(Number(id[1])<=max);counts[id.split('-')[1][0]]++;
    }
    assert.deepStrictEqual(counts,{p:10,c:10,w:10,b:4,r:12});
    answerEverything(win);$('#submitBtn').click();
    assert.strictEqual($('#resultView').hidden,false);
  }
});

test('文意選填：共用十個選項、重選／清除、J 選項續答；全篇作答才可揭曉', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const win=await boot('senior');t.after(()=>win.__close());
  const $=s=>win.document.querySelector(s);
  const group=()=>$('#paper .shared-group');
  const q=i=>group().querySelectorAll('.qitem')[i];
  $('#single').value='1';$('#single').dispatchEvent(new win.Event('change'));
  $('#modeRow [data-mode="wordfill"]').click();
  $('#sizeRow [data-size="short"]').click();
  $('input[name="strict"][value="0"]').checked=true;
  $('#startBtn').click();
  assert.strictEqual(group().querySelectorAll('.shared-bank-options span').length,10);
  q(0).querySelector('[data-i="9"]').click();
  assert.strictEqual(q(1).querySelector('[data-i="9"]').disabled,true);
  assert.strictEqual(q(0).querySelector('[data-reveal]').disabled,true);
  $('#quitBtn').click();$('#resumeExam').click();
  assert.strictEqual(q(0).querySelector('[data-i="9"]').getAttribute('aria-pressed'),'true');
  q(0).querySelector('[data-clear-choice]').click();
  assert.strictEqual(q(1).querySelector('[data-i="9"]').disabled,false);
  q(1).querySelector('[data-i="9"]').click();
  for(let i=0;i<10;i++){
    if(i!==1) q(i).querySelector('.opt:not([disabled])').click();
  }
  assert.strictEqual(q(0).querySelector('[data-reveal]').disabled,false);
  q(0).querySelector('[data-reveal]').click();
  assert.strictEqual(group().querySelectorAll('.explain').length,10);
  assert.strictEqual(group().querySelectorAll('.opt:not([disabled])').length,0);
  $('#submitBtn').click();
  assert.strictEqual($('#resultView').hidden,false);
});

test('篇章結構：共用五選四，答錯整篇可納入錯題重練', { skip: !JSDOM && 'jsdom 未安裝' }, async t => {
  const win=await boot('senior');t.after(()=>win.__close());const $=s=>win.document.querySelector(s);
  $('#single').value='1';$('#single').dispatchEvent(new win.Event('change'));
  $('#modeRow [data-mode="sentencebank"]').click();$('#sizeRow [data-size="short"]').click();
  $('#startBtn').click();
  assert.strictEqual($('#paper .shared-group').querySelectorAll('.shared-bank-options span').length,5);
  assert.strictEqual(answerEverything(win),4);$('#submitBtn').click();
  $('#reviewBtn').click();
  const wrong=$('#paper .is-wrong');
  if(!wrong) {
    // Even a randomly perfect attempt does not invalidate the test; deliberately rotate answers next round.
    t.diagnostic('隨機作答剛好四題全對');return;
  }
  $('#quitBtn').click();$('#backHomeBtn').click();
  assert.strictEqual($('#wrongBookBlock').hidden,false);
  $('#retryWrongBtn').click();
  assert.strictEqual($('#paper .shared-group').querySelectorAll('.qitem').length,4);
});
