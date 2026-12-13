/* 國三英文模考 — 邏輯
 * 資料來源：window.BANK（由 tools/build.js 從 content/v*.js 編譯）
 * 每一題的正解/說明都是加密字串，必須先作答才解得開，避免原始碼裡直接看到答案。
 */
(function () {
  'use strict';

  const BANK = window.BANK;
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  const LS_KEY = 'g9em.v1';

  // ---------- 解密（與 tools/build.js 的 seal() 對稱） ----------
  const SALT = 'g9em-v1';
  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  function keystream(seed, len) {
    let x = seed >>> 0 || 0x9e3779b9;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      x ^= x << 13; x >>>= 0;
      x ^= x >>> 17;
      x ^= x << 5; x >>>= 0;
      out[i] = (x >>> ((i % 4) * 8)) & 0xff;
    }
    return out;
  }
  function unseal(b64, id) {
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const ks = keystream(fnv1a(id + '|' + SALT), bytes.length);
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) out[i] = bytes[i] ^ ks[i];
    return JSON.parse(new TextDecoder().decode(out));
  }

  // ---------- 本機儲存 ----------
  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_KEY)) || {};
      return { wrong: s.wrong || {}, wrongGroups: s.wrongGroups || {}, history: s.history || [], seen: s.seen || {}, flagged: s.flagged || {} };
    } catch (e) { return { wrong: {}, wrongGroups: {}, history: [], seen: {}, flagged: {} }; }
  }
  function saveStore(s) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) { /* 存不了就算了 */ }
  }
  let store = loadStore();

  // ---------- 狀態 ----------
  const state = {
    vol: 5,
    mode: 'mock',
    size: 'mid',
    strict: true,
    paper: null,     // 本次出的題目物件
    answers: {},      // qid -> 選擇的索引（打亂後的索引）
    revealed: {},     // qid -> bool
    timerId: null,
    seconds: 0,
    retryWrong: false
  };

  const SIZE_OPTIONS = {
    mock:    [{ v: 'short', l: '短卷 · 14 題' }, { v: 'mid', l: '中卷 · 18 題' }, { v: 'full', l: '長卷 · 30 題' }],
    phrase:  [{ v: 'short', l: '10 題' }, { v: 'mid', l: '20 題' }, { v: 'full', l: '全部' }],
    grammar: [{ v: 'short', l: '8 題' }, { v: 'mid', l: '16 題' }, { v: 'full', l: '全部' }],
    cloze:   [{ v: 'short', l: '1 篇' }, { v: 'mid', l: '2 篇' }, { v: 'full', l: '全部' }],
    reading: [{ v: 'short', l: '1 篇' }, { v: 'mid', l: '2 篇' }, { v: 'full', l: '全部' }]
  };

  const RANGE_LABELS = [
    { max: 2, title: '前兩冊', sub: '七上＋七下' },
    { max: 3, title: '前三冊', sub: '七上到八上' },
    { max: 4, title: '前四冊', sub: '七上到八下' },
    { max: 5, title: '前五冊', sub: '七上到九上' },
    { max: 6, title: '六冊全部', sub: '涵蓋九下，適合會考複習' }
  ];

  // ================= 範圍資料彙整 =================
  function volsUpTo(max) { return BANK.vols.filter(v => v.vol <= max); }

  function pool(max, kind) {
    const vs = state.single ? BANK.vols.filter(v => v.vol === state.single) : volsUpTo(max);
    if (kind === 'phrase') return vs.flatMap(v => v.phrase.map(it => ({ ...it, vol: v.vol, kind: 'phrase' })));
    if (kind === 'grammar') return vs.flatMap(v => v.grammar.map(it => ({ ...it, vol: v.vol, kind: 'grammar' })));
    if (kind === 'cloze') return vs.flatMap(v => v.cloze.map(p => ({ ...p, vol: v.vol, kind: 'cloze' })));
    if (kind === 'reading') return vs.flatMap(v => v.reading.map(p => ({ ...p, vol: v.vol, kind: 'reading' })));
    return [];
  }

  // 可重現的洗牌（不需要每次都真隨機，但同一次出卷內要隨機）
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function take(arr, n) { return shuffle(arr).slice(0, Math.min(n, arr.length)); }

  // 優先出「沒考過」或「最久以前考過」的題目／篇章，抽完一輪池子才會重新循環。
  // idFn 決定抽取的最小單位：單題（phrase/grammar）用題目 id，克漏字／閱讀用整篇 id。
  function takeFresh(arr, n, idFn) {
    const shuffled = shuffle(arr); // 先洗牌，讓同樣「新鮮度」的題目之間順序隨機
    shuffled.sort((a, b) => (store.seen[idFn(a)] || 0) - (store.seen[idFn(b)] || 0));
    const picked = shuffled.slice(0, Math.min(n, shuffled.length));
    const now = Date.now();
    picked.forEach(x => { store.seen[idFn(x)] = now; });
    saveStore(store);
    return picked;
  }
  const idOfItem = it => it.i;
  const idOfGroup = g => g.i;

  // ================= 出卷 =================
  // 依目前範圍／題型／份量，算出各區塊「要抽幾題或幾篇」，純算數、不觸碰題庫，也不會更動
  // 出題紀錄。buildPaper() 與 buildPaperPreviewCount() 共用這份邏輯，確保預覽數字跟實際出的一致。
  function paperPlan() {
    const max = state.vol;
    if (state.mode === 'mock') {
      const sizeMap = { short: 0.4, mid: 0.65, full: 1 };
      const ratio = sizeMap[state.size];
      return {
        kind: 'mock',
        phraseN: Math.ceil(10 * ratio),
        grammarN: Math.ceil(6 * ratio),
        clozeN: Math.max(1, Math.round(2 * ratio)),
        readingN: Math.max(1, Math.round(2 * ratio))
      };
    }
    if (state.mode === 'phrase' || state.mode === 'grammar') {
      const countMap = { short: state.mode === 'phrase' ? 10 : 8, mid: state.mode === 'phrase' ? 20 : 16, full: 9999 };
      return { kind: state.mode, n: countMap[state.size] };
    }
    if (state.mode === 'cloze' || state.mode === 'reading') {
      const countMap = { short: 1, mid: 2, full: 9999 };
      return { kind: state.mode, n: countMap[state.size] };
    }
  }

  function buildPaper() {
    const max = state.vol;
    if (state.retryWrong) return buildWrongPaper();

    const plan = paperPlan();

    if (plan.kind === 'mock') {
      const phrase = takeFresh(pool(max, 'phrase'), plan.phraseN, idOfItem);
      const grammar = takeFresh(pool(max, 'grammar'), plan.grammarN, idOfItem);
      const cloze = takeFresh(pool(max, 'cloze'), plan.clozeN, idOfGroup);
      const reading = takeFresh(pool(max, 'reading'), plan.readingN, idOfGroup);
      return { sections: [
        { key: 'phrase', title: '一、片語與介系詞', items: phrase },
        { key: 'grammar', title: '二、文法句型', items: grammar },
        { key: 'cloze', title: '三、克漏字', groups: cloze },
        { key: 'reading', title: '四、閱讀測驗', groups: reading }
      ] };
    }

    if (plan.kind === 'phrase' || plan.kind === 'grammar') {
      const items = takeFresh(pool(max, plan.kind), plan.n, idOfItem);
      const title = plan.kind === 'phrase' ? '片語與介系詞練習' : '文法句型練習';
      return { sections: [{ key: plan.kind, title, items }] };
    }

    if (plan.kind === 'cloze' || plan.kind === 'reading') {
      const groups = takeFresh(pool(max, plan.kind), plan.n, idOfGroup);
      const title = plan.kind === 'cloze' ? '克漏字測驗' : '閱讀測驗';
      return { sections: [{ key: plan.kind, title, groups }] };
    }
  }

  function buildWrongPaper() {
    const entries = Object.values(store.wrong);
    const phrase = entries.filter(e => e.kind === 'phrase').map(e => e.item);
    const grammar = entries.filter(e => e.kind === 'grammar').map(e => e.item);
    const cloze = Object.values(store.wrongGroups).filter(g => g.kind === 'cloze').map(g => g.group);
    const reading = Object.values(store.wrongGroups).filter(g => g.kind === 'reading').map(g => g.group);
    return { sections: [
      { key: 'phrase', title: '片語與介系詞（錯題）', items: phrase },
      { key: 'grammar', title: '文法句型（錯題）', items: grammar },
      { key: 'cloze', title: '克漏字（錯題所在篇章，整篇重作）', groups: cloze },
      { key: 'reading', title: '閱讀測驗（錯題所在篇章，整篇重作）', groups: reading }
    ] };
  }

  // ================= 渲染：設定頁 =================
  function renderRangeGrid() {
    const el = $('#rangeGrid');
    el.innerHTML = RANGE_LABELS.map(r => `
      <button class="range-card" type="button" data-max="${r.max}" aria-pressed="${state.vol === r.max}">
        <span class="rc-num">${r.max}</span>
        <span class="rc-title">${r.title}</span>
        <span class="rc-sub">${r.sub}</span>
      </button>
    `).join('');
    $$('.range-card', el).forEach(btn => btn.addEventListener('click', () => {
      state.vol = Number(btn.dataset.max);
      state.retryWrong = false;
      renderRangeGrid();
      updateStartNote();
    }));
  }

  function renderModeRow() {
    $$('#modeRow .chip').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
      btn.onclick = () => {
        state.mode = btn.dataset.mode;
        state.retryWrong = false;
        renderModeRow();
        renderSizeRow();
        updateStartNote();
      };
    });
  }

  function renderSizeRow() {
    const el = $('#sizeRow');
    const opts = SIZE_OPTIONS[state.mode] || [];
    if (!opts.some(o => o.v === state.size)) state.size = opts[1] ? opts[1].v : 'mid';
    el.innerHTML = opts.map(o => `<button class="chip" data-size="${o.v}" aria-pressed="${state.size === o.v}"><strong>${o.l}</strong></button>`).join('');
    $$('.chip', el).forEach(btn => btn.addEventListener('click', () => {
      state.size = btn.dataset.size;
      renderSizeRow();
      updateStartNote();
    }));
  }

  function updateStartNote() {
    const p = buildPaperPreviewCount();
    $('#startNote').textContent = `本次約 ${p} 題。選好範圍與題型後按「開始作答」。`;
  }
  // 跟 buildPaper() 用同一份 paperPlan()，但只算數量、不抽題，所以使用者在設定頁切換選項
  // 看預覽題數時，不會誤觸「不重複出題」的紀錄。
  function buildPaperPreviewCount() {
    try {
      const max = state.vol;
      const plan = paperPlan();
      const capLen = (kind, n) => Math.min(n, pool(max, kind).length);
      if (plan.kind === 'mock') {
        return capLen('phrase', plan.phraseN) + capLen('grammar', plan.grammarN)
          + poolItemCount('cloze', max, plan.clozeN) + poolItemCount('reading', max, plan.readingN);
      }
      if (plan.kind === 'phrase' || plan.kind === 'grammar') return capLen(plan.kind, plan.n);
      if (plan.kind === 'cloze' || plan.kind === 'reading') return poolItemCount(plan.kind, max, plan.n);
      return 0;
    } catch (e) { return '?'; }
  }
  // cloze/reading 是整篇抽，每篇底下有好幾小題，預覽題數要把小題數加總
  function poolItemCount(kind, max, n) {
    const groups = pool(max, kind);
    const take = groups.slice(0, Math.min(n, groups.length));
    return take.reduce((a, g) => a + g.b.length, 0);
  }

  function renderWrongBook() {
    const single = Object.values(store.wrong);
    const groups = Object.values(store.wrongGroups);
    const groupQCount = groups.reduce((a, g) => a + g.group.b.length, 0);
    const totalQ = single.length + groupQCount;
    const vols = new Set([...single.map(e => e.vol), ...groups.map(e => e.vol)]);
    const block = $('#wrongBookBlock');
    if (!totalQ) { block.hidden = true; return; }
    block.hidden = false;
    $('#wrongBookInfo').textContent = `目前累積 ${totalQ} 題錯題（含 ${groups.length} 篇克漏字／閱讀），涵蓋 ${vols.size} 個冊次。`;
  }

  function renderFlagged() {
    const block = $('#flaggedBlock');
    if (!block) return;
    const ids = Object.keys(store.flagged);
    if (!ids.length) { block.hidden = true; return; }
    block.hidden = false;
    $('#flaggedInfo').textContent = `有 ${ids.length} 題被標記為可能有問題。把下面的清單複製給出題的人，就能逐題重新檢查。`;
    $('#flaggedList').innerHTML = ids.map(id => {
      const f = store.flagged[id];
      return `<li><code>${escapeHtml(id)}</code>　<span class="h-meta">${escapeHtml(f.tag || '')}</span><br><span class="h-meta">${escapeHtml(f.q || '')}</span></li>`;
    }).join('');
  }

  function flaggedAsText() {
    return Object.entries(store.flagged)
      .map(([id, f]) => `${id}\t${f.tag || ''}\t${f.q || ''}`)
      .join('\n');
  }

  function renderHistory() {
    const block = $('#historyBlock');
    const list = store.history.slice(-6).reverse();
    if (!list.length) { block.hidden = true; return; }
    block.hidden = false;
    $('#historyList').innerHTML = list.map(h => `
      <li>
        <span>${h.label}<br><span class="h-meta">${h.when}</span></span>
        <span class="h-score">${h.score}<small style="font-size:.7em">/100</small></span>
      </li>
    `).join('');
  }

  // ================= 渲染：考卷 =================
  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function optionLetter(i) { return ['A', 'B', 'C', 'D'][i]; }

  function renderSingleItem(item, qid, numLabel) {
    const picked = state.answers[qid];
    const revealed = !!state.revealed[qid];
    const locked = state.strict; // 模考模式：交卷前不給看
    const canReveal = (picked != null) && !locked;

    const opts = item.o.map((text, i) => {
      let cls = 'opt';
      let mark = '';
      if (revealed) {
        const payload = unseal(item.s, qid);
        if (i === payload.a) { cls += ' is-right'; mark = '✓ 正解'; }
        else if (i === picked) { cls += ' is-wrong'; mark = '✕'; }
      } else if (picked === i) {
        cls += '';
      }
      const pressed = picked === i;
      return `<button class="${cls}" type="button" data-i="${i}" aria-pressed="${pressed}" ${revealed ? 'disabled' : ''}>
        <span class="letter">${optionLetter(i)}</span><span class="text en">${escapeHtml(text)}</span>
        ${mark ? `<span class="mark">${mark}</span>` : ''}
      </button>`;
    }).join('');

    const qtext = item.q ? `<p class="qtext"><span class="qnum">${numLabel}</span><span class="qbody en">${escapeHtml(item.q)}</span></p>` : `<p class="qtext"><span class="qnum">${numLabel}</span><span class="qbody">${escapeHtml(item.qzh || '')}</span></p>`;

    return `
      <div class="qitem" data-qid="${qid}">
        ${qtext}
        <div class="opts">${opts}</div>
        <div class="reveal-row" ${locked || state.auto || revealed ? "hidden" : ""}>
          ${revealed ? '' : `<button class="reveal-btn" type="button" data-reveal="${qid}" ${canReveal ? '' : 'disabled'}>看解答</button>`}
          ${!canReveal && !revealed ? `<span class="reveal-hint">${locked ? '交卷後才能看解答' : '先選一個答案'}</span>` : ''}
        </div>
        <div class="explain-slot"></div>
      </div>
    `;
  }

  function renderClozeGroup(group, secKey) {
    let passage = escapeHtml(group.p);
    group.b.forEach((_, i) => {
      const n = i + 1;
      const qid = `${group.i}-${i}`;
      const picked = state.answers[qid];
      const revealed = state.revealed[qid];
      let shown = `(${n})`;
      if (revealed) {
        const payload = unseal(group.b[i].s, qid);
        shown = group.b[i].o[payload.a];
      } else if (picked != null) {
        shown = `(${n})`;
      }
      passage = passage.replace(`__${n}__`, `<span class="blank${picked != null || revealed ? ' filled' : ''}" data-blankref="${qid}">${shown}</span>`);
    });

    const items = group.b.map((it, i) => {
      const qid = `${group.i}-${i}`;
      return renderSingleItem(it, qid, `(${i + 1})`);
    }).join('');

    return `
      <div class="qcard group" data-group="${group.i}">
        <p class="group-title">${escapeHtml(group.title)} <span class="tagline">第${group.vol}冊</span></p>
        <div class="passage"><div class="en">${passage}</div>${renderGloss(group)}</div>
        ${items}
      </div>
    `;
  }

  function renderGloss(group) {
    return group.gloss ? `<p class="word-note">字詞提示　${escapeHtml(group.gloss)}</p>` : "";
  }

  function renderReadingGroup(group) {
    const items = group.b.map((it, i) => renderSingleItem(it, `${group.i}-${i}`, `(${i + 1})`)).join('');
    return `
      <div class="qcard group" data-group="${group.i}">
        <p class="group-title">${escapeHtml(group.title)} <span class="tagline">第${group.vol}冊</span></p>
        <div class="passage"><div class="en">${escapeHtml(group.p)}</div>${renderGloss(group)}</div>
        ${items}
      </div>
    `;
  }

  function renderPaper() {
    const paper = state.paper;
    const el = $('#paper');
    let html = '';
    paper.sections.forEach(sec => {
      const hasContent = (sec.items && sec.items.length) || (sec.groups && sec.groups.length);
      if (!hasContent) return;
      html += `<div class="section-head"><h2>${sec.title}</h2><span>${sec.items ? sec.items.length + ' 題' : sec.groups.reduce((a, g) => a + g.b.length, 0) + ' 題'}</span></div>`;
      if (sec.items) {
        html += `<div class="qcard">` + sec.items.map((it, i) => renderSingleItem(it, it.i, i + 1)).join('') + `</div>`;
      }
      if (sec.groups) {
        sec.groups.forEach(g => {
          html += sec.key === 'cloze' ? renderClozeGroup(g, sec.key) : renderReadingGroup(g);
        });
      }
    });
    el.innerHTML = html;
    bindPaperEvents();
    updateProgress();
  }

  function allQids() {
    const ids = [];
    state.paper.sections.forEach(sec => {
      if (sec.items) sec.items.forEach(it => ids.push(it.i));
      if (sec.groups) sec.groups.forEach(g => g.b.forEach((_, i) => ids.push(`${g.i}-${i}`)));
    });
    return ids;
  }

  function bindPaperEvents(cards = $$('.qitem')) {
    cards.forEach(card => {
      const qid = card.dataset.qid;
      $$('.opt', card).forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.revealed[qid]) return;
          state.answers[qid] = Number(btn.dataset.i);
          if (state.auto) {
            state.revealed[qid] = true;
            recordAnswerResult(qid);
            refreshBlankPreview(qid);
          }
          rerenderQitem(qid);
          updateProgress();
        });
      });
      const revealBtn = $('[data-reveal]', card);
      if (revealBtn) revealBtn.addEventListener('click', () => {
        if (state.strict || state.answers[qid] == null) return;
        state.revealed[qid] = true;
        recordAnswerResult(qid);
        rerenderQitem(qid);
        refreshBlankPreview(qid);
      });
    });
  }

  function findItemByQid(qid) {
    for (const sec of state.paper.sections) {
      if (sec.items) {
        const it = sec.items.find(x => x.i === qid);
        if (it) return { item: it, kind: sec.key };
      }
      if (sec.groups) {
        for (const g of sec.groups) {
          const idx = qid.lastIndexOf('-');
          if (qid.startsWith(g.i + '-')) {
            const i = Number(qid.slice(g.i.length + 1));
            if (g.b[i]) return { item: g.b[i], kind: sec.key, group: g, index: i };
          }
        }
      }
    }
    return null;
  }

  function rerenderQitem(qid) {
    const found = findItemByQid(qid);
    if (!found) return;
    const card = document.querySelector(`.qitem[data-qid="${qid}"]`);
    if (!card) return;
    const numLabel = $('.qnum', card).textContent;
    card.outerHTML = renderSingleItem(found.item, qid, numLabel);
    const newCard = document.querySelector(`.qitem[data-qid="${qid}"]`);
    bindPaperEvents([newCard]);
    if (state.revealed[qid]) showExplain(qid, newCard);
  }

  function showExplain(qid, card) {
    const found = findItemByQid(qid);
    if (!found) return;
    const payload = unseal(found.item.s, qid);
    const picked = state.answers[qid];
    const ok = picked === payload.a;
    const slot = $('.explain-slot', card);
    if (!slot) return;
    slot.innerHTML = `
      <div class="explain">
        <div class="ex-head">
          <span class="ex-verdict ${ok ? 'ok' : 'no'}">${ok ? '✓ 答對了' : '✕ 答錯了'}</span>
          <span class="ex-tag">${escapeHtml(payload.t)}</span>
        </div>
        <p>正解是 <span class="ex-ans">${optionLetter(payload.a)}. ${escapeHtml(found.item.o[payload.a])}</span></p>
        <p>${escapeHtml(payload.w)}</p>
        <p class="ex-flag">${store.flagged[qid]
          ? '<span class="flagged-note">已回報，謝謝。這題會重新檢查。</span>'
          : `<button type="button" class="flag-btn" data-flag="${qid}">這題怪怪的</button>`}</p>
      </div>
    `;
    const flagBtn = $('[data-flag]', slot);
    if (flagBtn) flagBtn.addEventListener('click', () => {
      store.flagged[qid] = {
        tag: payload.t,
        q: (found.item.q || (found.group && found.group.title) || '').slice(0, 60),
        at: new Date().toISOString().slice(0, 10)
      };
      saveStore(store);
      showExplain(qid, card);
      toast('已記下這題，回首頁可以看到清單');
    });
  }

  function refreshBlankPreview(qid) {
    const found = findItemByQid(qid);
    if (!found || !found.group || found.group.p === undefined) return;
    // cloze 文章裡的 blank 顯示答案
    const el = document.querySelector(`.blank[data-blankref="${qid}"]`);
    if (!el) return;
    const payload = unseal(found.item.s, qid);
    el.textContent = found.item.o[payload.a];
    el.classList.add('filled');
  }

  function recordAnswerResult(qid) {
    const found = findItemByQid(qid);
    if (!found) return;
    const payload = unseal(found.item.s, qid);
    const picked = state.answers[qid];
    const ok = picked === payload.a;
    const kind = found.kind;

    if (found.group) {
      const gkey = found.group.i;
      const vol = found.group.vol;
      if (!ok) {
        store.wrongGroups[gkey] = { kind, vol, group: found.group };
      } else if (state.retryWrong) {
        // 整篇只要還有任何一題答錯，就保留在錯題本；全對才移除
        const stillWrong = found.group.b.some((it, i) => {
          const otherQid = `${gkey}-${i}`;
          if (otherQid === qid) return false;
          const otherPayload = unseal(it.s, otherQid);
          return state.answers[otherQid] !== otherPayload.a;
        });
        if (!stillWrong && store.wrongGroups[gkey]) delete store.wrongGroups[gkey];
      }
    } else {
      const key = qid;
      if (!ok) {
        store.wrong[key] = { kind, vol: found.item.vol, item: found.item };
      } else if (state.retryWrong && store.wrong[key]) {
        delete store.wrong[key];
      }
    }
    saveStore(store);
  }

  function updateProgress() {
    const ids = allQids();
    const answered = ids.filter(id => state.answers[id] != null).length;
    const bar = $('#progressBar');
    if (!ids.length) { bar.hidden = true; return; }
    bar.hidden = false;
    $('#progressFill').style.width = `${(answered / ids.length) * 100}%`;
    $('#progressText').textContent = `已作答 ${answered} / ${ids.length} 題`;
  }

  // ================= 計時 =================
  function startTimer() {
    state.seconds = 0;
    $('#timer').textContent = '00:00';
    $('#timer').hidden = !$('#timed').checked;
    if ($('#timer').hidden) return;
    clearInterval(state.timerId);
    state.timerId = setInterval(() => {
      state.seconds++;
      const m = String(Math.floor(state.seconds / 60)).padStart(2, '0');
      const s = String(state.seconds % 60).padStart(2, '0');
      $('#timer').textContent = `${m}:${s}`;
    }, 1000);
  }
  function stopTimer() { clearInterval(state.timerId); }

  // ================= 交卷 / 成績 =================
  function gradePaper() {
    const ids = allQids();
    let correct = 0;
    const byKind = {};
    ids.forEach(qid => {
      const found = findItemByQid(qid);
      if (!found) return;
      const payload = unseal(found.item.s, qid);
      const ok = state.answers[qid] === payload.a;
      if (ok) correct++;
      const kind = found.kind;
      byKind[kind] = byKind[kind] || { total: 0, correct: 0 };
      byKind[kind].total++;
      if (ok) byKind[kind].correct++;
      state.revealed[qid] = true; // 交卷後全部視為已揭曉，review 頁才看得到
      recordAnswerResult(qid);
    });
    return { total: ids.length, correct, byKind };
  }

  const KIND_LABEL = { phrase: '片語與介系詞', grammar: '文法句型', cloze: '克漏字', reading: '閱讀測驗' };

  function showResult() {
    stopTimer();
    const g = gradePaper();
    const score = g.total ? Math.round((g.correct / g.total) * 100) : 0;
    $('#wrongReview').hidden = g.total === g.correct;
    $('#scoreNum').textContent = score;
    $('#scoreDetail').textContent = `共 ${g.total} 題，答對 ${g.correct} 題。`;
    const bd = Object.entries(g.byKind).map(([k, v]) => {
      const pct = v.total ? Math.round((v.correct / v.total) * 100) : 0;
      const cls = pct >= 80 ? '' : pct >= 60 ? 'mid' : 'low';
      return `
        <div class="bd-row">
          <div class="bd-top"><span class="bd-name">${KIND_LABEL[k] || k}</span><span class="bd-val">${v.correct}/${v.total}</span></div>
          <div class="bd-bar"><div class="bd-fill ${cls}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
    $('#breakdown').innerHTML = bd || '<p class="muted">沒有作答紀錄。</p>';

    const label = state.retryWrong ? '錯題重練' : `${(state.single ? '第' + state.single + '冊' : RANGE_LABELS.find(r => r.max === state.vol).title)}・${modeLabel()}`;
    store.history.push({
      label, score,
      when: new Date().toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    });
    if (store.history.length > 30) store.history = store.history.slice(-30);
    saveStore(store);

    switchView('resultView');
  }

  function modeLabel() {
    return { mock: '混合模考', phrase: '片語單練', cloze: '克漏字單練', reading: '閱讀單練', grammar: '文法單練' }[state.mode];
  }

  // ================= 視圖切換 =================
  function switchView(id) {
    ['setupView', 'examView', 'resultView'].forEach(v => { $('#' + v).hidden = (v !== id); });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    $('#progressBar').hidden = (id !== 'examView');
    $('#timer').hidden = (id !== 'examView');
  }

  function startExam() {
    state.paper = buildPaper();
    state.answers = {};
    state.revealed = {};
    const ids = allQids();
    if (!ids.length) {
      toast('這個範圍目前沒有符合的題目，換個題型試試');
      return;
    }
    const reveal = $('input[name="strict"]:checked').value;
    state.strict = reveal === '1';
    state.auto = reveal === 'auto';
    $('#filters').hidden = true;
    $('#paper').classList.remove('compact');
    $('#nextGap').hidden = false;
    $('#examTitle').textContent = state.retryWrong ? '錯題重練' : `${(state.single ? '第' + state.single + '冊' : RANGE_LABELS.find(r => r.max === state.vol).title)}・${modeLabel()}`;
    $('#examSub').textContent = state.strict ? '全部作答完後交卷才能看解答' : state.auto ? '選完立即解析，無法改答' : '選好後按「看解答」，揭曉前可改答';
    state.reviewing = false;
    $('#submitBtn').hidden = false;
    $('#quitBtn').textContent = '放棄這份考卷';
    switchView('examView');
    renderPaper();
    startTimer();
  }

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  // ================= 事件綁定（設定頁/成績頁） =================
  function jumpGap() {
    const card = $$('.qitem').find(c => state.answers[c.dataset.qid] == null);
    if (!card) { $('#submitBtn').scrollIntoView({block:'center'}); return; }
    card.scrollIntoView({block:'start'});
    $('.opt',card).focus({preventScroll:true});
  }

  function applyFilters() {
    const only = $('#errors').checked;
    $('#paper').classList.toggle('compact', $('#compact').checked);
    $$('.qitem').forEach(c => { c.hidden = only && !$('.is-wrong',c); });
    $$('.qcard').forEach(c => { c.hidden = !$('.qitem:not([hidden])',c); });
    $$('.section-head').forEach(h => {
      let n = h.nextElementSibling, count = 0;
      while (n && n.classList.contains('qcard')) {
        count += $$('.qitem:not([hidden])',n).length;
        n = n.nextElementSibling;
      }
      h.hidden = !count;
      $('span',h).textContent = count + ' 題';
    });
    $('#progressText').textContent = (only ? '錯題 ' : '全部 ') + $$('.qitem:not([hidden])').length + ' 題';
  }

  function bindStaticEvents() {
    $('#startBtn').addEventListener('click', () => { state.retryWrong = false; startExam(); });
    $('#homeBtn').addEventListener('click', () => { if (!$('#examView').hidden && !state.reviewing && !confirm('離開會放棄本次作答，確定回首頁？')) return; stopTimer(); switchView('setupView'); renderWrongBook(); renderHistory(); renderFlagged(); });
    $('#submitBtn').addEventListener('click', () => {
      const ids = allQids();
      const unanswered = ids.filter(id => state.answers[id] == null).length;
      if (unanswered) { toast('還有 ' + unanswered + ' 題，請完成再交卷'); jumpGap(); return; }
      showResult();
    });
    $('#quitBtn').addEventListener('click', () => {
      if (state.reviewing) {
        state.reviewing = false;
        switchView('resultView');
        return;
      }
      if (confirm('放棄這份考卷，不計入成績？')) { stopTimer(); switchView('setupView'); }
    });
    function review(errors) {
      $('#filters').hidden = false;
      $('#errors').checked = errors;
      $('#errors').disabled = $('#wrongReview').hidden;
      $('#compact').checked = false;
      $('#nextGap').hidden = true;
      state.strict = false; // review 模式下所有題目可見解答
      state.reviewing = true;
      switchView('examView');
      renderPaper();
      $$('.qitem').forEach(card => {
        const qid = card.dataset.qid;
        if (state.revealed[qid]) showExplain(qid, card);
      });
      $('#examSub').textContent = '逐題檢討（已交卷，解答全部開放）';
      $('#submitBtn').hidden = true;
      $('#quitBtn').textContent = '返回成績';
      $('#timer').hidden = true;
      applyFilters();
    }
    $('#reviewBtn').onclick = () => review(false);
    $('#wrongReview').onclick = () => review(true);
    $('#errors').onchange = $('#compact').onchange = applyFilters;
    $('#nextGap').onclick = jumpGap;
    $('#toEnd').onclick = () => $('#quitBtn').scrollIntoView({block:'center'});
    $('#single').onchange = e => {
      state.single = Number(e.target.value);
      $('#rangeGrid').hidden = !!state.single;
      updateStartNote();
    };
    $('#total').textContent = BANK.total;
    $('#againBtn').addEventListener('click', () => { state.retryWrong = false; startExam(); });
    $('#backHomeBtn').addEventListener('click', () => { switchView('setupView'); renderWrongBook(); renderHistory(); renderFlagged(); });
    $('#retryWrongBtn').addEventListener('click', () => { state.retryWrong = true; startExam(); });
    $('#copyFlaggedBtn').addEventListener('click', async () => {
      const text = flaggedAsText();
      try {
        await navigator.clipboard.writeText(text);
        toast('已複製到剪貼簿');
      } catch (e) {
        // 某些瀏覽器不給剪貼簿權限，就改成選取讓使用者自己複製
        const box = document.createElement('textarea');
        box.value = text;
        box.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:90%;height:8rem;z-index:99';
        document.body.appendChild(box);
        box.select();
        toast('請手動複製，點一下畫面關閉');
        document.addEventListener('click', () => box.remove(), { once: true });
      }
    });
    $('#clearFlaggedBtn').addEventListener('click', () => {
      if (confirm('清空回報清單？已回報過的題目會變回可再回報的狀態。')) {
        store.flagged = {}; saveStore(store); renderFlagged();
      }
    });
    $('#clearWrongBtn').addEventListener('click', () => {
      if (confirm('清空整個錯題本？')) { store.wrong = {}; store.wrongGroups = {}; saveStore(store); renderWrongBook(); }
    });
    $('#fontBtn').addEventListener('click', () => {
      const body = document.body;
      if (body.classList.contains('fs-xl')) body.classList.remove('fs-xl');
      else if (body.classList.contains('fs-lg')) body.classList.replace('fs-lg','fs-xl');
      else body.classList.add('fs-lg');
    });
  }

  // ================= 初始化 =================
  function init() {
    if (!BANK) { $('#paper').textContent = '題庫載入失敗。'; return; }
    for (const v of BANK.vols) {
      for (const x of [...v.phrase,...v.grammar]) if (store.wrong[x.i]) store.wrong[x.i].item = {...x,vol:v.vol};
      for (const x of [...v.cloze,...v.reading]) if (store.wrongGroups[x.i]) store.wrongGroups[x.i].group = {...x,vol:v.vol};
    }
    renderRangeGrid();
    renderModeRow();
    renderSizeRow();
    updateStartNote();
    renderWrongBook();
    renderHistory();
    renderFlagged();
    bindStaticEvents();
    // 恢復「交卷後才能看」為預設；quitBtn 文案在非 review 模式下要還原
    $('#quitBtn').textContent = '放棄這份考卷';
    $('#submitBtn').hidden = false;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
