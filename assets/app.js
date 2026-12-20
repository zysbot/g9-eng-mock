/* 國三英文模考 — 邏輯
 * 資料來源：window.BANK（由 tools/build.js 從 content/v*.js 編譯）
 * 一般作答畫面按解答模式揭曉答案。靜態題庫的答案與解說隨公開題庫提供。
 */
(function () {
  'use strict';

  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  // ---------- 學制：國三與高三共用同一套引擎 ----------
  // 只換題庫、範圍標籤、題型名稱與回合份量；作答、解答模式、錯題本、暫存都共用。
  // 兩個學制的紀錄分開存（lsKey 不同），互不影響。
  const STAGES = {
    junior: {
      key: 'junior',
      brand: '國三英文模考',
      docTitle: '國三英文模考 · 依冊次出卷',
      hero: '國三英文練習',
      heroSub: '依冊次複習，或按年度練習會考英語閱讀與聽力。',
      exam: '會考',
      lsKey: 'g9em.v1',
      bank: () => window.BANK,
      defaultVol: 5,
      volName: n => '第 ' + n + ' 冊',
      singleOptions: [
        [1, '只練第 1 冊（七上）'], [2, '只練第 2 冊（七下）'], [3, '只練第 3 冊（八上）'],
        [4, '只練第 4 冊（八下）'], [5, '只練第 5 冊（九上）'], [6, '只練第 6 冊（九下）']
      ],
      sections: {
        phrase: { title: '片語與介系詞', grouped: false, hint: '一題一個片語或介系詞' },
        grammar: { title: '文法句型', grouped: false, hint: '句型與時態' },
        cloze: { title: '克漏字', grouped: true, hint: '整篇文章挖空' },
        reading: { title: '閱讀測驗', grouped: true, hint: '長文、表格、書信' }
      },
      // 混合模考：依 sections 的順序配題。題組欄位是篇數。
      // 長回合刻意等於會考真卷：19 單題 + 24 題組題 = 43 題。
      roundSizes: {
        mock: [[6, 4, 1, 2], [9, 6, 2, 3], [11, 8, 3, 4]],
        phrase: [10, 16, 22],
        grammar: [8, 12, 16],
        cloze: [2, 4, 6],
        reading: [2, 4, 6]
      },
      focusLimits: { short: [3, 2, 1, 1], full: [11, 8, 3, 4] },
      ranges: [
        { max: 2, title: '前兩冊', sub: '七上＋七下' },
        { max: 3, title: '前三冊', sub: '七上到八上' },
        { max: 4, title: '前四冊', sub: '七上到八下' },
        { max: 5, title: '前五冊', sub: '七上到九上' },
        { max: 6, title: '六冊全部', sub: '涵蓋九下，適合會考複習' }
      ],
      live: true,
      pastHref: 'past.html'
    },
    senior: {
      key: 'senior',
      brand: '高三英文模考',
      docTitle: '高三英文模考 · 依學測範圍出卷',
      hero: '高三英文練習',
      heroSub: '依英文1～5 的範圍複習，題型比照學測英文。',
      exam: '學測',
      lsKey: 'g9em.s1',
      bank: () => window.BANK_SENIOR,
      defaultVol: 5,
      volName: n => '英文' + n,
      singleOptions: [
        [1, '只練英文1（高一上）'], [2, '只練英文2（高一下）'], [3, '只練英文3（高二上）'],
        [4, '只練英文4（高二下）'], [5, '只練英文5（高三上）']
      ],
      sections: {
        phrase: { title: '詞彙與搭配詞', grouped: false, hint: '學測第一大題的單題' },
        grammar: { title: '語法與句構', grouped: false, hint: '假設語氣、倒裝、分詞構句' },
        cloze: { title: '綜合測驗', grouped: true, hint: '整篇克漏字，每篇 5 格' },
        structure: { title: '篇章結構基礎', grouped: true, hint: '獨立四選一練習' },
        reading: { title: '閱讀測驗', grouped: true, hint: '長文、圖表、書信' },
        wordfill: { title: '文意選填', grouped: true, hint: '十選十，每詞限用一次' },
        sentencebank: { title: '篇章結構', grouped: true, hint: '五選四，每句限用一次' }
      },
      // 長回合刻意等於學測第壹部分：詞彙 10 + 語法 5 + 綜合測驗 2 篇 + 篇章結構 1 篇 + 閱讀 4 篇 = 46 題。
      roundSizes: {
        mock: [[5, 3, 1, 0, 1], [8, 4, 1, 1, 2], [10, 5, 2, 1, 4]],
        gsat: [[10, 2, 1, 1, 3], [10, 2, 1, 1, 3], [10, 2, 1, 1, 3]],
        phrase: [8, 14, 20],
        grammar: [6, 10, 14],
        cloze: [1, 2, 3],
        structure: [1, 2, 3],
        reading: [1, 2, 4],
        wordfill: [1, 2, 3],
        sentencebank: [1, 2, 3]
      },
      focusLimits: { short: [4, 2, 1, 0, 1, 0, 0], full: [10, 0, 2, 0, 3, 1, 1] },
      ranges: [
        { max: 2, title: '英文1–2', sub: '高一上下' },
        { max: 3, title: '英文1–3', sub: '高一到高二上' },
        { max: 4, title: '英文1–4', sub: '高一到高二，學測主體' },
        { max: 5, title: '英文1–5', sub: '含高三上，學測全範圍' }
      ],
      live: false,
      pastHref: 'past-senior.html'
    }
  };

  const REVIEW_PARAM = new URLSearchParams(location.search);
  const STAGE_KEY = 'g9em.stage';
  function pickStage() {
    const asked = REVIEW_PARAM.get('stage');
    if (Object.hasOwn(STAGES, asked)) return asked;
    if (REVIEW_PARAM.has('pilot')) return 'senior'; // 試測卷只有高三，網址少了 stage 也要開對
    let saved = null;
    try { saved = localStorage.getItem(STAGE_KEY); } catch { saved = null; }
    return Object.hasOwn(STAGES, saved) ? saved : 'junior';
  }
  const STAGE = STAGES[pickStage()];

  const BANK = STAGE.bank();
  const LS_KEY = STAGE.lsKey;
  const LIVE_API = STAGE.live ? window.G9_LIVE_API : '';
  const REVIEW_ROUTE = STAGE.key === 'junior' && REVIEW_PARAM.get('review') === String(reviewPacket.version);
  // 高三固定試測卷（?stage=senior&pilot=F01…F20）：同一份卷的作答才能算鑑別度，見 tools/pilot-forms.js。
  const PILOT_FORM = STAGE.key === 'senior' && typeof pilotForms === 'object'
    ? pilotForms.forms.find(form => form.key === REVIEW_PARAM.get('pilot')) ?? null : null;
  // 固定卷（審查卷或試測卷）：題目、順序都固定，強制交卷後才揭曉，紀錄與一般練習分開。
  const FIXED_ROUTE = REVIEW_ROUTE || !!PILOT_FORM;
  const PROFILE_KEY = 'g9em.profiles.v1';
  const MAX_ATTEMPTS = 120;
  const REPORT_REASONS = {
    answer: '有兩個選項都說得通',
    explanation: '解說看不懂或有疑問',
    interface: '畫面或操作有問題'
  };
  const profiles = loadProfiles();
  let profile = profiles.current;
  let catalog;
  let bankEntries;

  // ---------- 還原編碼（與 tools/build.js 的 seal() 對稱） ----------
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

  function answerKey(item, id) {
    return item.key ?? unseal(item.s, id);
  }

  // ---------- 本機儲存 ----------
  function readLocal(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  function loadProfiles() {
    const saved = readLocal(PROFILE_KEY);
    if (Array.isArray(saved?.ids) && saved.ids.includes(saved.current)) {
      const numbers = saved.numbers ?? Object.fromEntries(saved.ids.map((id, i) => [id, i + 1]));
      return { ...saved, numbers, nextNumber: saved.nextNumber ?? Math.max(...Object.values(numbers)) + 1 };
    }
    return { current: 'default', ids: ['default'], numbers: { default: 1 }, nextNumber: 2 };
  }

  function profileKey(id) { return id === 'default' ? LS_KEY : LS_KEY + '.' + id; }

  function loadStore(id = profile) {
    const s = readLocal(profileKey(id)) ?? {};
    return {
      wrong: s.wrong || {}, wrongGroups: s.wrongGroups || {}, history: s.history || [],
      seen: s.seen || {}, flagged: s.flagged || {}, attempts: s.attempts || [],
      liveHistory: s.liveHistory || { hashes: [], recent: [] }
    };
  }

  function saveStore(s) {
    try { localStorage.setItem(profileKey(profile), JSON.stringify(s)); return true; }
    catch { $('#storageWarning').hidden = false; return false; }
  }

  let store = loadStore();

  // ---------- 狀態 ----------
  const state = {
    vol: STAGE.defaultVol,
    mode: STAGE.key === 'senior' ? 'gsat' : 'mock',
    size: 'mid',
    strict: true,
    round: 0,
    paper: null,     // 本次出的題目物件
    lastQuestion: null,
    reportQuestion: null,
    answers: {},      // qid -> 選擇的索引（打亂後的索引）
    revealed: {},     // qid -> bool
    timerId: null,
    seconds: 0,
    retryWrong: false,
    focusSize: 0,
    unsure: new Set(),
    generating: null,
    grading: false,
    revealing: new Set()
  };

  // 回合份量、題型與範圍標籤都來自上面的學制設定。
  const ROUND_LABELS = ['短回合', '標準回合', '長回合'];
  const ROUND_KEYS = ['short', 'mid', 'full'];
  const ROUND_SIZES = STAGE.roundSizes;
  const SECTIONS = STAGE.sections;
  const RANGE_LABELS = STAGE.ranges;
  const KINDS = Object.keys(SECTIONS);
  const GSAT_KINDS = ['phrase', 'cloze', 'wordfill', 'sentencebank', 'reading'];
  const MOCK_KINDS = KINDS.filter(k => k !== 'wordfill' && k !== 'sentencebank');

  // ================= 範圍資料彙整 =================
  function volsUpTo(max) { return BANK.vols.filter(v => v.vol <= max); }

  function pool(max, kind) {
    const vs = state.single ? BANK.vols.filter(v => v.vol === state.single) : volsUpTo(max);
    if (!Object.hasOwn(SECTIONS, kind)) return [];
    return vs.flatMap(v => (v[kind] || []).map(it => ({ ...it, vol: v.vol, kind })));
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
  // 單題按題號、題組按篇抽取。未做過的先出，再以最早做過的補足。
  function takeFresh(entries, limit) {
    const shuffled = shuffle(entries);
    const fresh = shuffled.filter(entry => !store.seen[entry.i]);
    const review = shuffled.filter(entry => store.seen[entry.i])
      .sort((a, b) => store.seen[a.i] - store.seen[b.i]);
    // 先用足新題再取複習題。各批內優先選不同考點，缺額才用同考點的題。
    const picked = [];
    const usedTags = new Set();
    for (const batch of [fresh, review]) {
      const spare = [];
      for (const entry of batch) {
        if (picked.length === limit) return picked;
        if (entry.h !== undefined && usedTags.has(entry.h)) {
          spare.push(entry);
          continue;
        }
        if (entry.h !== undefined) usedTags.add(entry.h);
        picked.push(entry);
      }
      picked.push(...spare.slice(0, limit - picked.length));
    }
    return picked;
  }

  function paperPlan(size = state.size) {
    const index = ROUND_KEYS.indexOf(size);
    const sizes = ROUND_SIZES[state.mode][index];
    const mixed = state.mode === 'mock' || state.mode === 'gsat';
    const kinds = state.mode === 'gsat' ? GSAT_KINDS : state.mode === 'mock' ? MOCK_KINDS : [state.mode];
    return kinds.map((kind, i) => ({
      kind,
      ...SECTIONS[kind],
      limit: mixed ? sizes[i] : sizes,
      entries: pool(state.vol, kind)
    }));
  }

  function buildPaper() {
    if (state.retryWrong) return buildWrongPaper();
    if (state.focusSize) {
      const limits = state.focusSize === 12 ? STAGE.focusLimits.short : STAGE.focusLimits.full;
      const plans = KINDS.map((kind, i) => ({
        kind, ...SECTIONS[kind], limit: limits[i], entries: shuffle(pool(state.vol, kind))
      }));
      return focusPractice.select(plans, state.focusSize, store, catalog, pastStats);
    }
    const sections = paperPlan()
      .filter(({ entries, limit }) => limit > 0 && entries.length)
      .map(({ kind, title, grouped, entries, limit }) => {
        const picked = takeFresh(entries, limit);
        return { key: kind, title, [grouped ? 'groups' : 'items']: picked };
      });
    return { sections };
  }

  // 115 學測第壹部分：每回必須同時滿足分項與整篇配額，不能只靠總數 46。
  function validGsatPaper(paper) {
    const spec = [['phrase',10,1,4],['cloze',2,5,4],['wordfill',1,10,10],
      ['sentencebank',1,4,5],['reading',3,4,4]];
    const ids = new Set();
    if (paper.sections.length !== spec.length) return false;
    return spec.every(([kind,units,slots,options],i) => {
      const sec = paper.sections[i];
      const entries = slots === 1 ? sec.items : sec.groups;
      if (sec.key !== kind || !Array.isArray(entries) || entries.length !== units) return false;
      return entries.every(entry => {
        if (!entry.i || !(state.single ? entry.vol === state.single : entry.vol <= state.vol)) return false;
        if (slots !== 1 && (!entry.p || !Array.isArray(entry.b) || entry.b.length !== slots ||
            ((kind === 'wordfill' || kind === 'sentencebank') && !entry.shared))) return false;
        const items = slots === 1 ? [entry] : entry.b;
        return items.every((item,j) => {
          const id = slots === 1 ? entry.i : entry.i + '-' + j;
          if (ids.has(id) || !Array.isArray(item.o) || item.o.length !== options ||
              new Set(item.o).size !== options || !item.s) return false;
          ids.add(id);
          return true;
        });
      });
    }) && ids.size === 46;
  }

  function reviewPaper() {
    const sections = KINDS.map(kind => {
      const { title, grouped } = SECTIONS[kind];
      const entries = reviewPacket.entries.flatMap(id => {
        const entry = bankEntries.get(id);
        return entry?.kind === kind ? [entry.item] : [];
      });
      return { key: kind, title, [grouped ? 'groups' : 'items']: entries };
    });
    return { sections, audit: true };
  }

  function pilotPaper() {
    const sections = PILOT_FORM.sections.map(([kind, ids]) => {
      const { title, grouped } = SECTIONS[kind];
      return { key: kind, title, [grouped ? 'groups' : 'items']: ids.map(id => bankEntries.get(id)?.item) };
    });
    if (sections.some(sec => (sec.items ?? sec.groups).some(entry => !entry))) return null;
    return { sections, audit: true, pilot: PILOT_FORM.key };
  }

  // 試測作答碼：依試測卷 ids 的順序編碼，選項指紋取自這份卷實際顯示的選項。
  function pilotRecord() {
    const items = PILOT_FORM.ids.map(id => [id, findItemByQid(id).item.o]);
    return pilotCode.encode({
      version: pilotForms.version, form: PILOT_FORM.key, fp: pilotCode.fingerprint(items),
      nonce: pilotCode.nonce(), choices: PILOT_FORM.ids.map(id => state.answers[id])
    });
  }

  function pilotCopyText() {
    return `${state.pilotCode}\n\n試測卷 ${PILOT_FORM.key} · 共 ${PILOT_FORM.ids.length} 題。把這一整段交給老師即可（貼到表單或訊息都行）。作答碼只有選項字母，不含姓名或帳號。`;
  }

  function fixedTitle(paper) {
    return paper.pilot ? `試測卷 ${paper.pilot} · 英文1–5` : '固定審查卷 R' + reviewPacket.version + ' · 第五冊';
  }

  function isDraftPaper(paper = state.paper) {
    return !!paper && !paper.live && !state.retryWrong;
  }

  function draftKey() {
    if (REVIEW_ROUTE) return LS_KEY + '.review.' + reviewPacket.version;
    if (PILOT_FORM) return LS_KEY + '.pilot.' + pilotForms.version + '.' + PILOT_FORM.key;
    return profileKey(profile) + '.draft';
  }

  function getDraft() {
    const draft = readLocal(draftKey());
    return draft && !!draft.audit === FIXED_ROUTE && Array.isArray(draft.sections) &&
      draft.sections.every(section => Array.isArray(section) && section.length === 2) ? draft : null;
  }

  function saveDraft() {
    if (!isDraftPaper() || state.reviewing || $('#examView').hidden) return;
    const draft = {
      format: 2,
      audit: !!state.paper.audit,
      pilot: state.paper.pilot,
      focus: state.paper.focus,
      range: { single: state.single, vol: state.vol, mode: state.mode, size: state.size, focusSize: state.focusSize },
      reveal: state.strict ? '1' : state.auto ? 'auto' : '0',
      timed: !FIXED_ROUTE && $('#timed').checked,
      round: state.round,
      seconds: !$('#timer').hidden ? Math.floor((Date.now() - state.timerStart) / 1000) : state.seconds,
      sections: state.paper.sections.map(sec => [sec.key, sec.items ?? sec.groups]),
      answers: state.answers, revealed: state.revealed, unsure: [...state.unsure],
      lastQuestion: state.lastQuestion
    };
    try { localStorage.setItem(draftKey(), JSON.stringify(draft)); }
    catch { $('#draftWarning').hidden = false; }
  }

  function clearDraft() {
    try { localStorage.removeItem(draftKey()); }
    catch { $('#draftWarning').hidden = false; }
  }

  function renderDraftStatus() {
    const draft = getDraft();
    $('#resumeBlock').hidden = !draft;
    if (draft) {
      $('#draftDetail').textContent = `有一份未完成的${draft.pilot ? '試測卷' : draft.audit ? '審查卷' : '練習'}（已答 ${Object.keys(draft.answers ?? {}).length} 題）。`;
    }
  }

  function isDraftEntry(entry, grouped) {
    const hasOptions = item => Array.isArray(item?.o) && [4, 5, 10].includes(item.o.length) &&
      item.o.every(option => typeof option === 'string') && typeof item.s === 'string';
    const prefix = STAGE.key === 'junior' ? 'v' : 's';
    if (!STAGE.singleOptions.some(([vol]) => vol === entry?.vol) ||
        !new RegExp(`^${prefix}${entry.vol}-[pgcsrbw][0-9]+$`).test(entry.i ?? '')) return false;
    if (grouped) {
      return typeof entry.title === 'string' && typeof entry.p === 'string' &&
        Array.isArray(entry.b) && entry.b.length > 0 && entry.b.every(hasOptions) &&
        (entry.shared ? entry.b.every(it => JSON.stringify(it.o) === JSON.stringify(entry.b[0].o)) &&
          ((entry.b.length === 10 && entry.b[0].o.length === 10) || (entry.b.length === 4 && entry.b[0].o.length === 5))
          : entry.b.every(it => it.o.length === 4));
    }
    return hasOptions(entry) && entry.o.length === 4 && typeof entry.q === 'string';
  }

  function resumeDraft() {
    const draft = getDraft();
    if (!draft) return;
    const sections = draft.sections.flatMap(([key, saved]) => {
      if (!Object.hasOwn(SECTIONS, key) || !Array.isArray(saved)) return [];
      const { title, grouped } = SECTIONS[key];
      // Earlier drafts recorded only IDs. This release preserves their question text and option order.
      const entries = draft.format === 2 ? saved : saved.map(id => bankEntries.get(id)?.item);
      return entries.every(entry => isDraftEntry(entry, grouped))
        ? [{ key, title, [grouped ? 'groups' : 'items']: entries }] : [];
    });
    if (sections.length !== draft.sections.length || !sections.length) {
      clearDraft();
      renderDraftStatus();
      toast('這份作答暫存已無法還原，請重新開卷。');
      return;
    }
    const range = draft.range;
    state.single = STAGE.singleOptions.some(([vol]) => vol === range?.single) ? range.single : 0;
    state.vol = RANGE_LABELS.some(({ max }) => max === range?.vol) ? range.vol : STAGE.defaultVol;
    state.mode = Object.hasOwn(ROUND_SIZES, range?.mode) ? range.mode : 'mock';
    state.size = ROUND_KEYS.includes(range?.size) ? range.size : 'mid';
    state.focusSize = [12,43,46].includes(range?.focusSize) ? range.focusSize : 0;
    state.round = Math.max(0, (Number.isSafeInteger(draft.round) ? draft.round : 1) - 1);
    state.retryWrong = false;
    $('#single').value = state.single || '';
    $('#rangeGrid').hidden = !!state.single;
    renderRangeGrid();
    renderModeRow();
    const reveal = ['1','0','auto'].includes(draft.reveal) ? draft.reveal : '1';
    $('input[name="strict"][value="' + reveal + '"]').checked = true;
    $('#timed').checked = !!draft.timed;
    $('#liveMode').checked = false;
    openPaper({ sections, audit: !!draft.audit, pilot: PILOT_FORM && draft.pilot === PILOT_FORM.key ? PILOT_FORM.key : undefined, focus: draft.focus }, draft.audit ? '1' : reveal, draft);
  }

  function reviewRecord() {
    const lines = ['固定審查卷 R' + reviewPacket.version, $('#scoreDetail').textContent, ''];
    allQids().forEach((id, i) => {
      const { item } = findItemByQid(id);
      const key = answerKey(item, id);
      const choice = state.answers[id];
      lines.push(`${i + 1}. ${id}｜作答 ${optionLetter(choice)}. ${item.o[choice]}｜正解 ${optionLetter(key.a)}. ${item.o[key.a]}`);
      lines.push(key.w, '');
    });
    return lines.join('\n');
  }

  function countRoundItems(entry) {
    return entry.b?.length ?? 1;
  }

  function roundCoverage(paper) {
    const picked = paper.sections.flatMap(section => section.items ?? section.groups ?? []);
    const fresh = picked.filter(entry => !store.seen[entry.i]);
    return { picked, fresh: fresh.reduce((n, entry) => n + countRoundItems(entry), 0) };
  }

  function rememberRound() {
    const { picked } = roundCoverage(state.paper);
    const now = Date.now();
    picked.forEach(entry => { store.seen[entry.i] = now; });
  }

  function buildWrongPaper() {
    return { sections: KINDS.map(kind => ({
      key: kind, title: SECTIONS[kind].title + '（錯題）',
      ...(SECTIONS[kind].grouped
        ? {groups: Object.values(store.wrongGroups).filter(g => g.kind === kind).map(g => g.group)}
        : {items: Object.values(store.wrong).filter(e => e.kind === kind).map(e => e.item)})
    })) };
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

  // 題型按鈕依學制的 sections 產生：國三四種、高三五種（多了篇章結構）。
  function renderModeRow() {
    const el = $('#modeRow');
    const mockHint = MOCK_KINDS.map(kind => SECTIONS[kind].title).join(' + ');
    const chips = [{ mode: 'mock', title: STAGE.key === 'senior' ? '綜合練習' : '混合模考', hint: mockHint }].concat(
      KINDS.filter(kind => pool(RANGE_LABELS[RANGE_LABELS.length - 1].max, kind).length)
        .map(kind => ({ mode: kind, title: SECTIONS[kind].title + '單練', hint: SECTIONS[kind].hint || '' }))
    );
    if (STAGE.key === 'senior') chips.unshift({mode: 'gsat', title: '學測選擇題模考', hint: '115 年起五大題・46 題（不含混合與非選）'});
    if (!chips.some(chip => chip.mode === state.mode)) state.mode = 'mock';
    el.innerHTML = chips.map(chip =>
      `<button class="chip" data-mode="${chip.mode}" type="button" aria-pressed="${chip.mode === state.mode}"><strong>${chip.title}</strong><small>${chip.hint}</small></button>`
    ).join('');
    $$('.chip', el).forEach(btn => {
      btn.onclick = () => {
        state.mode = btn.dataset.mode;
        state.retryWrong = false;
        renderModeRow();
        updateStartNote();
      };
    });
  }

  // 單冊下拉選單同樣依學制產生。
  function renderSingleSelect() {
    const el = $('#single');
    el.innerHTML = '<option value="">累積複習</option>' +
      STAGE.singleOptions.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
    el.value = state.single ? String(state.single) : '';
  }

  // 學制切換：換頁重載，避免兩套題庫的狀態混在一起。
  function renderStageSwitch() {
    const el = $('#stageSwitch');
    if (!el) return;
    el.innerHTML = Object.values(STAGES).map(stage =>
      `<button type="button" data-stage="${stage.key}" aria-pressed="${stage.key === STAGE.key}"><strong>${stage.brand.replace('英文模考', '英文')}</strong><small>${stage.key === 'junior' ? '六冊・會考題型' : '英文1–5・學測題型'}</small></button>`
    ).join('');
    $$('button', el).forEach(btn => btn.addEventListener('click', () => {
      if (btn.dataset.stage === STAGE.key) return;
      try { localStorage.setItem(STAGE_KEY, btn.dataset.stage); } catch { /* 無法保存時仍可用網址切換 */ }
      location.search = '?stage=' + btn.dataset.stage;
    }));
  }

  function roundSizeText(size) {
    const plan = paperPlan(size);
    if (plan.length === 1 && plan[0].grouped) {
      return Math.min(plan[0].limit, plan[0].entries.length) + ' 篇';
    }
    let min = 0;
    let max = 0;
    for (const { entries, limit } of plan) {
      const counts = entries.map(countRoundItems).sort((a, b) => a - b);
      const count = Math.min(limit, counts.length);
      min += counts.slice(0, count).reduce((a, b) => a + b, 0);
      max += counts.slice(counts.length - count).reduce((a, b) => a + b, 0);
    }
    return (min === max ? min : min + '–' + max) + ' 題';
  }

  function renderSizeRow() {
    const el = $('#sizeRow');
    if (state.mode === 'gsat') {
      state.size = 'full';
      el.innerHTML = '<span class="chip" aria-pressed="true">正式選擇題規格 · 46 題</span>';
      return;
    }
    el.innerHTML = ROUND_KEYS.map((key, index) =>
      `<button type="button" class="chip" data-size="${key}" aria-pressed="${state.size === key}"><strong>${ROUND_LABELS[index]} · ${roundSizeText(key)}</strong></button>`
    ).join('');
    $$('.chip', el).forEach(btn => btn.addEventListener('click', () => {
      state.size = btn.dataset.size;
      $$('.chip', el).forEach(option => option.setAttribute('aria-pressed', String(option === btn)));
      updateStartNote(false);
    }));
  }

  function nextRoundText() {
    const plan = paperPlan();
    const fresh = plan.filter(({ entries }) => entries.some(entry => !store.seen[entry.i]));
    if (state.mode === 'gsat') {
      const fullFresh = Math.min(...plan.map(({ entries, limit }) =>
        Math.floor(entries.filter(entry => !store.seen[entry.i]).length / limit)));
      if (fullFresh > 0) return '尚可完成 ' + fullFresh + ' 回完全不重複的 46 題學測選擇題模考。每回維持五大題配額。';
      if (!fresh.length) return '本範圍的正式題庫已練完。下一回合仍是五大題 46 題，優先複習較久未練的題。';
      return '本範圍仍有尚未作答的題；下一回合優先出新題，並以較久未練的題補足五大題 46 題。';
    }
    if (!fresh.length) return '這個範圍與題型已練過一輪。下一回合會重練較久沒做的題。';
    const needsReview = plan.some(({ entries, limit }) =>
      entries.filter(entry => !store.seen[entry.i]).length < Math.min(limit, entries.length)
    );
    const levels = fresh.map(({ title, grouped, entries }) => {
      const remaining = entries.filter(entry => !store.seen[entry.i]).length;
      return title + ' ' + remaining + (grouped ? ' 篇' : ' 題');
    });
    const suffix = needsReview ? '。下一回合會以較久沒做的題補足份量。' : '。';
    return '尚未做過：' + levels.join('、') + suffix;
  }

  function updateStartNote(refreshSizes = true) {
    const live = $('#liveMode').checked;
    $('#liveSettings').hidden = !live;
    $('#modeBlock').hidden = live;
    $('#sizeBlock').hidden = live;
    $('#revealStep').textContent = live ? '二、' : '四、';
    $('#startBtn').textContent = live ? '出題並開始作答' : '開始作答';
    if (live) {
      $('#startNote').textContent = '代碼由老師提供。交卷後可沿用範圍，再生成下一回合。';
      $('#poolNote').textContent = '';
      return;
    }
    if (refreshSizes) renderSizeRow();
    $('#startNote').textContent = state.mode === 'gsat'
      ? '每回 46 題：詞彙 10、綜合測驗 10、文意選填 10、篇章結構 4、閱讀 12。混合題與寫作另練。'
      : '本回合 ' + roundSizeText(state.size) + '。交卷後可用同樣設定繼續。';
    $('#poolNote').textContent = nextRoundText().replaceAll('下一回合', '本回合');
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
    $('#wrongBookInfo').textContent = `可重練 ${totalQ} 題，涵蓋 ${vols.size} 個冊次。單題錯題 ${single.length} 題。` +
      (groups.length ? `另有 ${groups.length} 篇曾答錯的題組，重練時會作答整篇（共 ${groupQCount} 小題）。` : '');
  }

  function renderFlagged() {
    const block = $('#flaggedBlock');
    if (!block) return;
    const ids = Object.keys(store.flagged);
    if (!ids.length) { block.hidden = true; return; }
    block.hidden = false;
    $('#flaggedInfo').textContent = `有 ${ids.length} 則回報存在這個瀏覽器。可複製清單交給老師或出題者。`;
    $('#flaggedList').innerHTML = ids.map(id => {
      const f = store.flagged[id];
      return `<li><code>${escapeHtml(id)}</code>　<span class="h-meta">${escapeHtml(REPORT_REASONS[f.reason] || f.tag || '')}</span><br><span class="h-meta">${escapeHtml(f.q || '')}</span></li>`;
    }).join('');
  }

  function flaggedAsText() {
    return Object.entries(store.flagged)
      .map(([id, f]) => [
        [id, REPORT_REASONS[f.reason], f.tag, f.q].filter(Boolean).join(' · '),
        f.details || f.liveDetails
      ].filter(Boolean).join('\n'))
      .join('\n');
  }

  function renderHistory() {
    const block = $('#historyBlock');
    const list = store.history.slice(-6).reverse();
    if (!list.length) { block.hidden = true; return; }
    block.hidden = false;
    $('#historyList').innerHTML = list.map(h => `
      <li>
        <span>${escapeHtml(h.label)}<br><span class="h-meta">${escapeHtml(h.when)}</span></span>
        <span class="h-score">${h.score}<small style="font-size:.7em">/100</small></span>
      </li>
    `).join('');
  }

  function syncWrongBook() {
    for (const [id, { kind, vol, item }] of bankEntries) {
      if (item.b && store.wrongGroups[id]) store.wrongGroups[id] = { kind, vol, group: item };
      if (!item.b && store.wrong[id]) store.wrong[id] = { kind, vol, item };
    }
  }

  function renderProfile() {
    const select = $('#profileSelect');
    select.replaceChildren(...profiles.ids.map(id => new Option('練習檔 ' + profiles.numbers[id], id)));
    select.value = profile;
    $('#profileLabel').textContent = select.selectedOptions[0]?.textContent ?? '';
  }

  function showSetup() {
    switchView('setupView');
    updateStartNote();
    renderWrongBook();
    renderHistory();
    renderFlagged();
    renderProfile();
    renderDraftStatus();
  }

  function chooseProfile(id) {
    profile = id;
    profiles.current = id;
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles)); }
    catch { $('#storageWarning').hidden = false; }
    store = loadStore();
    syncWrongBook();
    showSetup();
  }

  function addProfile() {
    const id = crypto.randomUUID();
    profiles.ids.push(id);
    profiles.numbers[id] = profiles.nextNumber++;
    chooseProfile(id);
  }

  function backupProfile() {
    const archive = {
      version: 1,
      attempts: store.attempts,
      wrong: Object.keys(store.wrong).filter(id => catalog.has(id)),
      wrongGroups: Object.keys(store.wrongGroups).filter(id => bankEntries.has(id)),
      seen: Object.entries(store.seen).filter(([id]) => bankEntries.has(id))
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(archive)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'g9-練習檔.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function importProfile(event) {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error();
      const archive = JSON.parse(await file.text());
      if (archive?.version !== 1 || !['attempts', 'wrong', 'wrongGroups', 'seen'].every(key => Array.isArray(archive[key]))) throw new Error();
      const now = Date.now();
      const attempts = archive.attempts.slice(-MAX_ATTEMPTS).flatMap(round => {
        if (!Number.isSafeInteger(round?.at) || round.at <= 0 || round.at > now || !Array.isArray(round.items)) return [];
        const items = new Map();
        for (const item of round.items) {
          if (Array.isArray(item) && catalog.has(item[0]) && [0, 1, 2].includes(item[1])) items.set(item[0], item[1]);
        }
        return items.size ? [{ at: round.at, items: [...items] }] : [];
      }).sort((a, b) => a.at - b.at);
      const seen = archive.seen.filter(pair => Array.isArray(pair) && bankEntries.has(pair[0]) &&
        Number.isSafeInteger(pair[1]) && pair[1] > 0 && pair[1] <= now);
      if ($('#setupView').hidden) return;
      addProfile();
      store.attempts = attempts;
      store.seen = Object.fromEntries(seen);
      for (const id of archive.wrong) {
        const entry = bankEntries.get(id);
        if (entry && !entry.item.b) store.wrong[id] = entry;
      }
      for (const id of archive.wrongGroups) {
        const entry = bankEntries.get(id);
        if (entry?.item.b) store.wrongGroups[id] = { kind: entry.kind, vol: entry.vol, group: entry.item };
      }
      saveStore(store);
      renderWrongBook();
      toast('已匯入成新的練習檔');
    } catch { toast('無法匯入。請選擇本站匯出的練習檔。'); }
  }

  function showParentSummary() {
    $('#parentSummary').value = focusPractice.summary(store.attempts, catalog, store.flagged);
    $('#parentCopyStatus').textContent = '';
    $('#parentDialog').showModal();
  }

  function focusText(paper) {
    const { mix, names } = paper.focus;
    const total = mix.wrong + mix.related + mix.general;
    let text = `共 ${total} 題：之前答錯 ${mix.wrong} 題、同考點新題 ${mix.related} 題、範圍複習 ${mix.general} 題。`;
    if (names.length) text += ' 這回練習：' + names.join('、') + '。';
    if (!(mix.wrong + mix.related)) text += ' 目前按冊次複習。交卷結果會用來挑選下一回的題目。';
    return text;
  }

  function startFocus(size) {
    if (state.grading || state.generating) return;
    state.round = 0;
    state.retryWrong = false;
    state.focusSize = size;
    startExam();
  }

  // ================= 渲染：考卷 =================
  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function optionLetter(i) { return Number.isInteger(i) && i >= 0 && i < 26 ? String.fromCharCode(65 + i) : '—'; }

  function renderSingleItem(item, qid, numLabel, group) {
    const picked = state.answers[qid];
    const revealed = !!state.revealed[qid];
    const locked = state.strict; // 模考模式：交卷前不給看
    const canReveal = (picked != null) && !locked;

    const sharedIds = group?.shared ? group.b.map((_, i) => group.i + '-' + i) : [];
    const groupComplete = !group?.shared || sharedIds.every(id => state.answers[id] != null);
    const opts = item.o.map((text, i) => {
      let cls = 'opt';
      let mark = '';
      if (revealed) {
        const payload = answerKey(item, qid);
        if (i === payload.a) { cls += ' is-right'; mark = group?.shared ? '✓' : '✓ 正解'; }
        else if (i === picked) { cls += ' is-wrong'; mark = '✕'; }
      } else if (picked === i) {
        cls += '';
      }
      const pressed = picked === i;
      const taken = !revealed && group?.shared && sharedIds.some(id => id !== qid && state.answers[id] === i);
      return `<button class="${cls}" type="button" data-i="${i}" aria-pressed="${pressed}" ${revealed || taken ? 'disabled' : ''} aria-label="${optionLetter(i)}. ${escapeHtml(text)}${taken ? '（已用）' : ''}">
        <span class="letter">${optionLetter(i)}</span><span class="text en">${group?.shared ? '' : escapeHtml(text)}</span>
        ${mark ? `<span class="mark">${mark}</span>` : ''}
      </button>`;
    }).join('');

    const unsure = !state.paper.audit && !revealed && catalog.has(qid) ? `<label class="unsure"><input type="checkbox" data-unsure ${state.unsure.has(qid) ? 'checked' : ''}> 這題我不確定</label>` : '';
    const prompt = item.q || item.qzh || '';
    const qtext = `<p class="qtext" tabindex="-1"><span class="qnum">${numLabel}</span><span class="qbody ${item.q ? 'en' : ''}">${escapeHtml(prompt)}</span></p>`;

    return `
      <div class="qitem" data-qid="${qid}">
        ${qtext}
        ${group ? '<button class="passage-nav" type="button" data-open-passage>看題組原文</button>' : ''}
        ${state.paper.audit && !state.paper.pilot ? `<p class="review-id">題號 ${escapeHtml(qid)}</p>` : ''}
        <div class="opts${group?.shared ? ' shared-picks' + (revealed ? ' shared-reviewed' : '') : ''}">${opts}</div>
        ${group?.shared && picked != null ? `<p class="shared-choice">已選：${optionLetter(picked)}. ${escapeHtml(item.o[picked])} ${revealed ? '' : '<button type="button" class="passage-nav" data-clear-choice>清除</button>'}</p>` : ''}
        ${unsure}
        <div class="reveal-row" ${locked || state.auto || revealed ? "hidden" : ""}>
          ${revealed ? '' : `<button class="reveal-btn" type="button" data-reveal="${qid}" ${canReveal && groupComplete ? '' : 'disabled'}>${group?.shared ? '看整篇解答' : '看解答'}</button>`}
          ${!canReveal && !revealed ? `<span class="reveal-hint">${locked ? '交卷後才能看解答' : '先選一個答案'}</span>` : ''}
        </div>
        <div class="explain-slot"></div>
      </div>
    `;
  }

  function renderClozeGroup(group, firstNumber) {
    let passage = escapeHtml(group.p);
    group.b.forEach((_, i) => {
      const n = i + 1;
      const qid = `${group.i}-${i}`;
      const picked = state.answers[qid];
      const revealed = state.revealed[qid];
      let shown = `(${firstNumber ? firstNumber + i : n})`;
      if (group.shared && picked != null && !revealed) shown = optionLetter(picked) + '. ' + group.b[i].o[picked];
      if (revealed) {
        const payload = answerKey(group.b[i], qid);
        shown = group.b[i].o[payload.a];
      }
      passage = passage.replace(`__${n}__`, `<span class="blank${picked != null || revealed ? ' filled' : ''}" data-blankref="${qid}">${escapeHtml(shown)}</span>`);
    });

    const items = group.b.map((it, i) => {
      const qid = `${group.i}-${i}`;
      return renderSingleItem(it, qid, firstNumber + i, group);
    }).join('');

    return `
      <div class="qcard group${group.shared ? ' shared-group' : ''}" data-group="${group.i}" style="--question-count:${group.b.length}">
        ${renderPassage(group, passage)}
        ${group.shared ? `<div class="shared-bank"><strong>共用選項 · 每項限用一次${group.b.length === 4 ? '（五選四）' : '（十選十）'}</strong><div class="shared-bank-options">${group.b[0].o.map((o,i) => `<span class="en${group.b.some((_,j) => state.answers[group.i + '-' + j] === i) ? ' used' : ''}" data-bank-index="${i}">${optionLetter(i)}. ${escapeHtml(o)}</span>`).join('')}</div><p class="muted">作答區點選字母，已使用的選項會鎖定；可清除或修改原答案。練習模式須全篇作答後一起揭曉。</p></div>` : ''}
        ${items}
      </div>
    `;
  }

  function renderGloss(group) {
    return group.gloss ? `<p class="word-note">字詞提示　${escapeHtml(group.gloss)}</p>` : "";
  }

  function renderPassage(group, passage) {
    return `<p class="group-title" tabindex="-1"><span class="group-name">${escapeHtml(group.title)}</span> <span class="tagline">第${group.vol}冊</span></p>
      <div class="passage">
        <button class="passage-nav" type="button" data-back-to-question hidden></button>
        <div class="en">${passage}</div>${renderGloss(group)}
      </div>`;
  }

  function renderReadingGroup(group, firstNumber) {
    const items = group.b.map((it, i) => renderSingleItem(it, `${group.i}-${i}`, firstNumber + i, group)).join('');
    return `
      <div class="qcard group" data-group="${group.i}" style="--question-count:${group.b.length}">
        ${renderPassage(group, escapeHtml(group.p))}
        ${items}
      </div>
    `;
  }

  function renderPaper() {
    const paper = state.paper;
    const el = $('#paper');
    let html = '';
    let firstNumber = 1;
    paper.sections.forEach(sec => {
      const hasContent = (sec.items && sec.items.length) || (sec.groups && sec.groups.length);
      if (!hasContent) return;
      html += `<div class="section-head"><h2>${sec.title}</h2><span>${sec.items ? sec.items.length + ' 題' : sec.groups.reduce((a, g) => a + g.b.length, 0) + ' 題'}</span></div>`;
      if (sec.items) {
        html += `<div class="qcard">` + sec.items.map((it, i) => renderSingleItem(it, it.i, firstNumber + i)).join('') + `</div>`;
        firstNumber += sec.items.length;
      }
      if (sec.groups) {
        sec.groups.forEach(g => {
          html += (sec.key === 'cloze' || sec.key === 'structure' || g.shared) ? renderClozeGroup(g, firstNumber) : renderReadingGroup(g, firstNumber);
          firstNumber += g.b.length;
        });
      }
    });
    el.innerHTML = html;
    bindPaperEvents();
    $$('.qitem', el).forEach(card => {
      const qid = card.dataset.qid;
      if (state.revealed[qid]) showExplain(qid, card);
    });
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
          if (state.revealed[qid] || state.revealing.has(qid) || state.grading) return;
          const found = findItemByQid(qid);
          const next = Number(btn.dataset.i);
          if (found.group?.shared) {
            const ids = found.group.b.map((_, i) => found.group.i + '-' + i);
            if (ids.some(id => id !== qid && state.answers[id] === next)) return;
            state.answers[qid] = next;
            state.lastQuestion = qid;
            refreshSharedGroup(found.group, qid);
            if (state.auto && !state.strict && ids.every(id => state.answers[id] != null)) ids.forEach(revealAnswer);
            else saveDraft();
          } else {
            state.answers[qid] = next;
            state.lastQuestion = qid;
            rerenderQitem(qid);
            updateProgress();
            if (state.auto) revealAnswer(qid);
            else saveDraft();
          }
        });
      });
      const clear = $('[data-clear-choice]', card);
      if (clear) clear.onclick = () => {
        const found = findItemByQid(qid);
        if (state.revealed[qid] || !found?.group?.shared) return;
        delete state.answers[qid]; state.lastQuestion = qid;
        refreshSharedGroup(found.group, qid); saveDraft();
      };
      const confidence = $('[data-unsure]', card);
      if (confidence) confidence.onchange = () => {
        state.lastQuestion = qid;
        if (confidence.checked) state.unsure.add(qid);
        else state.unsure.delete(qid);
        saveDraft();
      };
      const revealBtn = $('[data-reveal]', card);
      if (revealBtn) revealBtn.addEventListener('click', () => {
        if (state.strict || state.answers[qid] == null) return;
        const group = findItemByQid(qid)?.group;
        if (group?.shared) {
          const ids = group.b.map((_, i) => group.i + '-' + i);
          if (ids.every(id => state.answers[id] != null)) ids.forEach(revealAnswer);
        } else revealAnswer(qid);
      });
    });
  }

  function refreshSharedGroup(group, qid) {
    const card = $$('#paper [data-group]').find(el => el.dataset.group === group.i);
    const first = Number($('.qnum', card).textContent);
    const active = document.activeElement?.dataset.i;
    card.outerHTML = renderClozeGroup(group, first);
    const next = $$('#paper [data-group]').find(el => el.dataset.group === group.i);
    bindPaperEvents($$('.qitem', next));
    const activeItem = questionCard(qid);
    const target = active != null ? $(`.opt[data-i="${active}"]`, activeItem) : $('.qtext', activeItem);
    target?.focus({preventScroll: true});
    updateProgress();
  }

  async function revealAnswer(qid) {
    if (state.revealed[qid] || state.revealing.has(qid) || state.grading) return;
    const id = state.paper.live;
    if (id) {
      state.revealing.add(qid);
      const card = $$('.qitem').find(card => card.dataset.qid === qid);
      card?.setAttribute('aria-busy', 'true');
      try {
        const result = await liveRequest('reveal', { id, qid, picked: state.answers[qid] });
        if (state.paper.live !== id) return;
        findItemByQid(qid).item.key = result.key;
        state.answers[qid] = result.picked;
      } catch (error) {
        if (state.paper.live === id) toast(error.message);
        return;
      } finally {
        card?.removeAttribute('aria-busy');
        state.revealing.delete(qid);
      }
    }
    state.revealed[qid] = true;
    if (!id && !state.paper.audit) { recordAnswerResult(qid); saveStore(store); }
    rerenderQitem(qid);
    refreshBlankPreview(qid);
    saveDraft();
  }

  function findItemByQid(qid) {
    for (const sec of state.paper.sections) {
      if (sec.items) {
        const it = sec.items.find(x => x.i === qid);
        if (it) return { item: it, kind: it.kind ?? sec.key };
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
    const focused = card.contains(document.activeElement);
    const option = focused ? document.activeElement.dataset.i : undefined;
    card.outerHTML = renderSingleItem(found.item, qid, numLabel, found.group);
    const newCard = document.querySelector(`.qitem[data-qid="${qid}"]`);
    bindPaperEvents([newCard]);
    if (state.revealed[qid]) showExplain(qid, newCard);
    if (focused) {
      const target = state.revealed[qid] ? $('.explain', newCard) : $(`.opt[data-i="${option}"]`, newCard);
      target?.focus({ preventScroll: true });
    }
  }

  function showExplain(qid, card) {
    const found = findItemByQid(qid);
    if (!found) return;
    const payload = answerKey(found.item, qid);
    const picked = state.answers[qid];
    const ok = picked === payload.a;
    const slot = $('.explain-slot', card);
    if (!slot) return;
    slot.innerHTML = `
      <div class="explain" tabindex="-1">
        <div class="ex-head">
          <span class="ex-verdict ${ok ? 'ok' : 'no'}">${ok ? '✓ 答對了' : '✕ 答錯了'}</span>
          <span class="ex-tag">${escapeHtml(payload.t)}</span>
        </div>
        <p>正解是 <span class="ex-ans">${optionLetter(payload.a)}. ${escapeHtml(found.item.o[payload.a])}</span></p>
        <p class="ex-reason">${escapeHtml(payload.w)}</p>
        ${state.paper.focus ? capReference(qid) : ''}
        ${state.paper.audit ? '' : `<p class="ex-flag"><button type="button" class="flag-btn" data-flag>${store.flagged[qid] ? '已儲存回報 · 編輯' : '這題怪怪的'}</button></p>`}
      </div>
    `;
  }

  function saveQuestionReport(event) {
    event.preventDefault();
    const card = questionCard(state.reportQuestion);
    const qid = card?.dataset.qid;
    const found = qid && findItemByQid(qid);
    const reason = new FormData(event.currentTarget).get('problem');
    if (!found || !Object.hasOwn(REPORT_REASONS, reason)) return;
    const { group, item, index } = found;
    const key = answerKey(item, qid);
    const question = item.q || item.qzh || `克漏字第 ${index + 1} 格`;
    const previous = store.flagged[qid];
    store.flagged[qid] = {
      tag: key.t,
      q: (item.q || group?.title || '').slice(0, 80),
      at: new Date().toISOString().slice(0, 10),
      reason,
      details: [
        group?.title,
        group?.p,
        question,
        ...item.o.map((option, i) => `${optionLetter(i)}. ${option}`),
        `顯示正解 ${optionLetter(key.a)}. ${item.o[key.a]}`,
        key.w
      ].filter(Boolean).join('\n')
    };
    if (!saveStore(store)) {
      if (previous) store.flagged[qid] = previous;
      else delete store.flagged[qid];
      $('#questionReportStatus').textContent = '目前無法在瀏覽器儲存回報。請稍後重試。';
      return;
    }
    $('#questionReportDialog').close();
    $('[data-flag]', card).textContent = '已儲存回報 · 編輯';
    toast('回報已存在本機，可到首頁複製');
  }

  function capReference(qid) {
    const ref = catalog.get(qid)?.reference;
    if (!ref) return '';
    const data = pastStats[115];
    const i = ref - 1;
    const options = data.optAll[i].map((rate, index) => optionLetter(index) + ' ' + rate.toFixed(2) + '%');
    return `<details class="cap-reference"><summary>會考參照 · 115 年閱讀第 ${ref} 題</summary>
      <p>${escapeHtml(pastObjectives[data.obj[i]])}。這些統計來自該道會考真題。</p>
      <p>通過率 ${(data.p[i] * 100).toFixed(2)}% · 鑑別度 ${data.d[i].toFixed(2)}</p>
      <p>全體選答率 ${options.join('、')}</p>
      <a href="https://cap.rcpet.edu.tw/examination.html" target="_blank" rel="noopener">官方題本與數據</a></details>`;
  }

  function refreshBlankPreview(qid) {
    const found = findItemByQid(qid);
    if (!found || !found.group || found.group.p === undefined) return;
    // cloze 文章裡的 blank 顯示答案
    const el = document.querySelector(`.blank[data-blankref="${qid}"]`);
    if (!el) return;
    const payload = answerKey(found.item, qid);
    el.textContent = found.item.o[payload.a];
    el.classList.add('filled');
  }

  function recordAnswerResult(qid) {
    const found = findItemByQid(qid);
    if (!found) return;
    const payload = answerKey(found.item, qid);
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
          const otherPayload = answerKey(it, otherQid);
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
  function startTimer(seconds = 0) {
    stopTimer();
    state.seconds = seconds;
    state.timerStart = Date.now() - seconds * 1000;
    const timer = $('#timer');
    timer.hidden = FIXED_ROUTE || !$('#timed').checked;
    if (timer.hidden) return;
    function tick() {
      state.seconds = Math.floor((Date.now() - state.timerStart) / 1000);
      const m = String(Math.floor(state.seconds / 60)).padStart(2, '0');
      const s = String(state.seconds % 60).padStart(2, '0');
      timer.textContent = `${m}:${s}`;
    }
    tick();
    state.timerId = setInterval(tick, 1000);
  }
  function stopTimer() { clearInterval(state.timerId); }

  // ================= 交卷 / 成績 =================
  function gradePaper() {
    const ids = allQids();
    let correct = 0;
    const byKind = {};
    const recorded = [];
    ids.forEach(qid => {
      const found = findItemByQid(qid);
      if (!found) return;
      const payload = answerKey(found.item, qid);
      const ok = state.answers[qid] === payload.a;
      if (ok) correct++;
      if (!state.paper.audit && catalog.has(qid)) recorded.push([qid, ok ? (state.unsure.has(qid) ? 2 : 1) : 0]);
      const kind = found.kind;
      byKind[kind] = byKind[kind] || { total: 0, correct: 0 };
      byKind[kind].total++;
      if (ok) byKind[kind].correct++;
      state.revealed[qid] = true; // 交卷後全部視為已揭曉，review 頁才看得到
      if (!state.paper.audit) recordAnswerResult(qid);
    });
    if (recorded.length) {
      store.attempts = [...store.attempts, { at: Date.now(), items: recorded }].slice(-MAX_ATTEMPTS);
    }
    return { total: ids.length, correct, byKind };
  }

  const KIND_LABEL = Object.fromEntries(Object.entries(SECTIONS).map(([kind, {title}]) => [kind, title]));

  function showResult() {
    stopTimer();
    const g = gradePaper();
    const isLive = !!state.paper.live;
    const isAudit = !!state.paper.audit;
    if (isDraftPaper()) clearDraft();
    const fresh = isLive ? g.total : roundCoverage(state.paper).fresh;
    if (!state.retryWrong && !isLive && !isAudit) rememberRound();
    $('#roundResultNote').hidden = state.retryWrong || isAudit;
    $('#roundResultNote').textContent = isAudit ? '' : state.paper.focus ? focusText(state.paper) :
      state.retryWrong ? '' : isLive ? '下一回合會依同樣範圍重新命題。' : nextRoundText();
    $('#resultFocus').hidden = !!state.paper.focus || isAudit;
    $('#resultParent').hidden = isAudit;
    const written = $('#resultWritten');
    written.hidden = STAGE.key !== 'senior' || state.mode !== 'gsat' || !!state.paper.focus || state.retryWrong || isAudit;
    if (!written.hidden) written.href = 'senior-written.html?vol=' + (state.single || state.vol);
    $('#copyReview').hidden = !isAudit;
    state.pilotCode = null;
    if (state.paper.pilot) {
      try { state.pilotCode = pilotRecord(); }
      catch { $('#copyReview').hidden = true; toast('這份作答無法產生試測作答碼，請通知老師。'); }
    }
    $('#copyReview').textContent = state.paper.pilot ? '複製試測作答碼' : '查看審查紀錄';
    $('#againBtn').textContent = isAudit ? '重做審查卷' : state.paper.focus ? '繼續弱點加強' : '下一回合 · 同範圍與題型';
    // 試測卷只收第一次作答：重做的成績已經看過解答，會把通過率灌高。
    $('#againBtn').hidden = state.retryWrong || !!state.paper.pilot;
    $('#reviewAgainBtn').hidden = state.retryWrong || isAudit;
    $('#roundMix').textContent = state.retryWrong || isAudit ? '' : `第 ${state.round} 回合 · 新題 ${fresh} 題 · 複習 ${g.total - fresh} 題`;
    const score = g.total ? Math.round((g.correct / g.total) * 100) : 0;
    $('#wrongReview').hidden = g.total === g.correct;
    $('#scoreNum').textContent = score;
    $('#scoreLabel').textContent = STAGE.key === 'senior' && state.mode === 'gsat' && !state.paper.focus && !state.retryWrong && !isAudit ? '答對率換算百分制' : '得分';
    $('#scoreDetail').textContent = `共 ${g.total} 題，答對 ${g.correct} 題。`;
    const officialScore = $('#scoreOfficial');
    const official = STAGE.key === 'senior' && state.mode === 'gsat' && !state.paper.focus &&
      !state.retryWrong && !isAudit && !isLive && validGsatPaper(state.paper);
    officialScore.hidden = !official;
    if (official) {
      const points = Object.entries(g.byKind).reduce((sum,[kind,result]) =>
        sum + result.correct * (kind === 'sentencebank' || kind === 'reading' ? 2 : 1), 0);
      officialScore.textContent = (state.strict ? '學測選擇題原始分數：' : '練習原始分數（已可揭曉解答）：') +
        points + ' / 62 分（不含混合題與寫作，不等同官方級分）';
    }
    const bd = Object.entries(g.byKind).map(([k, v]) => {
      const pct = v.total ? Math.round((v.correct / v.total) * 100) : 0;
      const cls = pct >= 80 ? '' : pct >= 60 ? 'mid' : 'low';
      return `
        <div class="bd-row">
          <div class="bd-top"><span class="bd-name">${isLive && k === 'phrase' ? '字彙與片語' : KIND_LABEL[k] || k}</span><span class="bd-val">${v.correct}/${v.total}</span></div>
          <div class="bd-bar"><div class="bd-fill ${cls}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
    $('#breakdown').innerHTML = bd || '<p class="muted">沒有作答紀錄。</p>';

    if (!isAudit) {
      const label = state.retryWrong ? '錯題重練' : `${(state.single ? '第' + state.single + '冊' : RANGE_LABELS.find(r => r.max === state.vol).title)}・${modeLabel()}`;
      store.history.push({
        label, score,
        when: new Date().toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
      });
      if (store.history.length > 30) store.history = store.history.slice(-30);
      saveStore(store);
    }
    switchView('resultView');
    $('#scoreLabel').focus({ preventScroll: true });
  }

  function modeLabel() {
    if (state.paper.focus) return state.focusSize === 12 ? '今日 12 題' : '弱點加強';
    if (state.paper.live) return '即時命題';
    return state.mode === 'gsat' ? '學測選擇題模考' : state.mode === 'mock' ? (STAGE.key === 'senior' ? '綜合練習' : '混合模考') : (SECTIONS[state.mode]?.title || '') + '單練';
  }

  // ================= 視圖切換 =================
  function switchView(id) {
    ['setupView', 'examView', 'resultView'].forEach(v => { $('#' + v).hidden = (v !== id); });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    $('#progressBar').hidden = (id !== 'examView');
    $('#timer').hidden = (id !== 'examView');
  }

  async function liveRequest(action, body, signal = AbortSignal.timeout(15000)) {
    let response;
    try {
      response = await fetch(LIVE_API + '/api/live/' + action, {
        method: 'POST',
        body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json' },
        signal
      });
    } catch {
      throw new Error('無法連到即時命題服務，請稍後重試。');
    }
    const data = await response.json().catch(() => null);
    if (!response.ok || !data) throw new Error(data?.error || '即時命題服務暫時無法回應。');
    return data;
  }

  function recordLiveHistory(items) {
    const history = store.liveHistory;
    history.hashes = [...new Set([...history.hashes, ...items.map(item => item.hash)])].slice(-4000);
    history.recent = [...history.recent, ...items.map(({ kind, text }) => ({ kind, text }))].slice(-65);
    saveStore(store);
  }

  async function startExam() {
    if (state.generating || state.grading) return;
    if (FIXED_ROUTE) {
      if (getDraft() && !confirm(`開始新卷會取代未交卷的${PILOT_FORM ? '試測' : '審查'}作答。確定繼續？`)) return;
      state.retryWrong = false;
      const paper = PILOT_FORM ? pilotPaper() : reviewPaper();
      if (!paper) { toast('這份試測卷與目前題庫對不上，請通知老師。'); return; }
      return openPaper(paper, '1');
    }
    const reveal = $('input[name="strict"]:checked').value;
    if (state.focusSize || state.retryWrong || !$('#liveMode').checked) {
      if (!state.retryWrong && getDraft() && !confirm('開始新卷會取代未交卷的練習。確定繼續？')) return;
      const paper = buildPaper();
      if (state.mode === 'gsat' && !state.focusSize && !state.retryWrong && !validGsatPaper(paper)) { toast('這個範圍的完整學測題組尚未載入，請更新頁面或改選綜合練習。'); return; }
      return openPaper(paper, reveal);
    }
    const code = $('#liveCode').value.trim();
    if (!code) {
      toast('請先輸入班級練習代碼');
      $('#liveCode').focus();
      return;
    }

    const controller = new AbortController();
    state.generating = controller;
    $('#generationDialog').showModal();
    try {
      const result = await liveRequest('round', {
        code, single: state.single || 0, max: state.vol, mode: reveal, ...store.liveHistory
      }, AbortSignal.any([controller.signal, AbortSignal.timeout(120000)]));
      if (controller.signal.aborted) return;
      recordLiveHistory(result.history);
      openPaper({ ...result.paper, live: result.id }, reveal);
    } catch (error) {
      if (!controller.signal.aborted) toast(error.message);
    } finally {
      state.generating = null;
      $('#generationDialog').close();
    }
  }

  function openPaper(paper, reveal, draft) {
    state.paper = paper;
    state.answers = {};
    state.revealed = {};
    state.unsure = new Set();
    const ids = allQids();
    state.lastQuestion = ids.includes(draft?.lastQuestion) ? draft.lastQuestion : null;
    if (!ids.length) {
      toast('這個範圍目前沒有符合的題目，換個題型試試');
      return;
    }
    if (draft) {
      for (const id of ids) {
        const choice = draft.answers?.[id];
        if (Number.isInteger(choice) && choice >= 0 && choice < findItemByQid(id).item.o.length) state.answers[id] = choice;
        if (state.answers[id] != null && draft.revealed?.[id] === true && reveal !== '1') state.revealed[id] = true;
      }
      state.unsure = new Set(ids.filter(id => draft.unsure?.includes(id)));
    }
    if (!state.retryWrong) state.round++;
    state.strict = reveal === '1';
    state.auto = reveal === 'auto';
    $('#filters').hidden = true;
    $('#paper').classList.remove('compact');
    $('#nextGap').hidden = false;
    $('#reviewAgainBtn').hidden = true;
    $('#examTitle').textContent = paper.audit ? fixedTitle(paper) : state.retryWrong ? '錯題重練' : `${(state.single ? STAGE.volName(state.single) : RANGE_LABELS.find(r => r.max === state.vol).title)}・${modeLabel()}・第 ${state.round} 回合`;
    $('#examSub').textContent = state.strict ? '全部作答完後交卷才能看解答' : state.auto ? '選完立即解析，無法改答' : '選好後按「看解答」，揭曉前可改答';
    $('#focusPaperNote').hidden = !paper.focus;
    $('#focusPaperNote').textContent = paper.focus ? focusText(paper) : '';
    state.reviewing = false;
    $('#submitBtn').hidden = false;
    $('#quitBtn').textContent = isDraftPaper(paper) ? '暫停並回首頁' : '放棄這份考卷';
    $('#draftWarning').hidden = true;
    switchView('examView');
    renderPaper();
    startTimer(draft && Number.isFinite(draft.seconds) ? Math.max(draft.seconds, 0) : 0);
    saveDraft();
    if (state.lastQuestion) focusQuestion(questionCard(state.lastQuestion));
    else if (draft && ids.some(id => state.answers[id] == null)) jumpGap();
  }

  function toast(msg) {
    const el = $('#notice');
    el.textContent = msg;
    el.classList.add('toast');
    clearTimeout(state.noticeTimer);
    state.noticeTimer = setTimeout(() => {
      el.textContent = '';
      el.classList.remove('toast');
    }, 3000);
  }

  // ================= 事件綁定（設定頁/成績頁） =================
  function questionCard(qid) {
    return $$('#paper .qitem').find(card => card.dataset.qid === qid);
  }

  function scrollToTarget(el) {
    el.scrollIntoView({ block: 'start' });
    el.focus({ preventScroll: true });
  }

  function focusQuestion(card) {
    if (!card || card.hidden) return;
    scrollToTarget($('.qtext', card));
    if (!state.reviewing) {
      state.lastQuestion = card.dataset.qid;
      saveDraft();
    }
  }

  function jumpGap() {
    const missing = $$('#paper .qitem').filter(card => state.answers[card.dataset.qid] == null);
    if (!missing.length) {
      scrollToTarget($('#submitBtn'));
      toast('已全部作答，可以交卷');
      return;
    }
    const card = missing[0];
    focusQuestion(card);
    const title = $('.group-name', card.closest('.qcard'))?.textContent;
    toast(`還有 ${missing.length} 題未答，已跳到第 ${$('.qnum', card).textContent} 題${title ? ' · ' + title : ''}`);
  }

  function handlePaperNavigation(event) {
    const button = event.target.closest('button');
    if (!button) return;
    const card = button.closest('.qitem');
    if (button.hasAttribute('data-open-passage')) {
      const group = card.closest('.group');
      const back = $('[data-back-to-question]', group);
      back.dataset.qid = card.dataset.qid;
      back.textContent = `回到第 ${$('.qnum', card).textContent} 題`;
      back.hidden = false;
      if (!state.reviewing) { state.lastQuestion = card.dataset.qid; saveDraft(); }
      scrollToTarget($('.group-title', group));
    } else if (button.hasAttribute('data-back-to-question')) {
      button.hidden = true;
      focusQuestion(questionCard(button.dataset.qid));
    } else if (button.hasAttribute('data-flag')) {
      const { qid } = card.dataset;
      const form = $('#questionReportForm');
      form.reset();
      const savedReason = store.flagged[qid]?.reason;
      if (Object.hasOwn(REPORT_REASONS, savedReason)) form.elements.problem.value = savedReason;
      state.reportQuestion = qid;
      $('#questionReportId').textContent = `第 ${$('.qnum', card).textContent} 題 · ${qid}`;
      $('#questionReportStatus').textContent = '';
      $('#questionReportDialog').showModal();
    }
  }

  function openCopyDialog(title, text) {
    $('#reviewDialogTitle').textContent = title;
    const box = $('#reviewRecord');
    box.setAttribute('aria-label', title);
    box.value = text;
    $('#reviewCopyStatus').textContent = '';
    $('#reviewDialog').showModal();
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
    window.addEventListener('pagehide', saveDraft);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveDraft();
    });
    $('#paper').addEventListener('click', handlePaperNavigation);
    $('#questionReportForm').addEventListener('submit', saveQuestionReport);
    $('#cancelQuestionReport').addEventListener('click', () => $('#questionReportDialog').close());
    $('#resumeExam').onclick = resumeDraft;
    $('#startReview').onclick = startExam;
    $('#copyReview').onclick = () => state.paper?.pilot
      ? openCopyDialog('試測作答碼', pilotCopyText())
      : openCopyDialog('本卷審查紀錄', reviewRecord());
    $('#copyReviewText').onclick = async () => {
      const box = $('#reviewRecord');
      try {
        await navigator.clipboard.writeText(box.value);
        $('#reviewCopyStatus').textContent = '已複製紀錄。';
      } catch {
        box.select();
        $('#reviewCopyStatus').textContent = '已選取文字，可手動複製。';
      }
    };
    window.addEventListener('storage', event => {
      if (event.key === draftKey() && !$('#setupView').hidden) renderDraftStatus();
      if (event.key !== profileKey(profile)) return;
      store = loadStore();
      syncWrongBook();
      if (!$('#setupView').hidden) {
        renderWrongBook();
        renderHistory();
        renderFlagged();
      }
    });
    $('#liveMode').onchange = () => updateStartNote();
    $('#cancelGeneration').onclick = () => state.generating?.abort();
    $('#generationDialog').addEventListener('cancel', () => state.generating?.abort());
    $('#startBtn').addEventListener('click', () => { state.round = 0; state.retryWrong = false; state.focusSize = 0; startExam(); });
    $('#focusShort').onclick = () => startFocus(12);
    $('#focusFull').onclick = $('#resultFocus').onclick = () => startFocus(STAGE.key === 'senior' ? 46 : 43);
    $('#openParent').onclick = $('#resultParent').onclick = showParentSummary;
    $('#profileSelect').onchange = event => chooseProfile(event.target.value);
    $('#newProfile').onclick = addProfile;
    $('#exportProfile').onclick = backupProfile;
    $('#importProfile').onchange = importProfile;
    $('#clearProfile').onclick = () => {
      if (!confirm('刪除這份練習檔在此瀏覽器中的錯題與作答紀錄？')) return;
      try {
        localStorage.removeItem(profileKey(profile) + '.draft');
        localStorage.removeItem(profileKey(profile));
      }
      catch { $('#storageWarning').hidden = false; return; }
      if (profiles.ids.length > 1) {
        profiles.ids = profiles.ids.filter(id => id !== profile);
        delete profiles.numbers[profile];
      }
      chooseProfile(profiles.ids[0]);
    };
    $('#copyParent').onclick = async () => {
      const box = $('#parentSummary');
      try {
        await navigator.clipboard.writeText(box.value);
        $('#parentCopyStatus').textContent = '已複製，可以貼給家長。';
      } catch {
        box.select();
        $('#parentCopyStatus').textContent = '已選取摘要，請手動複製。';
      }
    };
    $('#homeBtn').addEventListener('click', () => {
      if (!$('#examView').hidden && !state.reviewing) {
        if (isDraftPaper()) saveDraft();
        else if (!confirm('離開會放棄本次作答，確定回首頁？')) return;
      }
      stopTimer();
      showSetup();
    });
    $('#submitBtn').addEventListener('click', async () => {
      if (state.grading || state.revealing.size) return;
      const ids = allQids();
      const unanswered = ids.filter(id => state.answers[id] == null).length;
      if (unanswered) { jumpGap(); return; }
      const id = state.paper.live;
      if (id) {
        state.grading = true;
        const button = $('#submitBtn');
        button.disabled = true;
        button.textContent = '正在批改';
        try {
          const { keys } = await liveRequest('submit', { id, picks: state.answers });
          if (state.paper.live !== id || $('#examView').hidden) return;
          ids.forEach(qid => { findItemByQid(qid).item.key = keys[qid]; });
        } catch (error) {
          if (state.paper.live === id) toast(error.message);
          return;
        } finally {
          state.grading = false;
          button.disabled = false;
          button.textContent = '交卷看成績';
        }
      }
      showResult();
    });
    $('#quitBtn').addEventListener('click', () => {
      if (state.reviewing) {
        state.reviewing = false;
        switchView('resultView');
        return;
      }
      if (isDraftPaper()) { saveDraft(); stopTimer(); showSetup(); }
      else if (confirm('放棄這份考卷，不計入成績？')) { stopTimer(); showSetup(); }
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
      $('#examSub').textContent = '逐題檢討（已交卷，解答全部開放）';
      $('#submitBtn').hidden = true;
      $('#quitBtn').textContent = '返回成績';
      $('#reviewAgainBtn').hidden = state.retryWrong || !!state.paper.audit;
      $('#timer').hidden = true;
      applyFilters();
    }
    $('#reviewBtn').onclick = () => review(false);
    $('#wrongReview').onclick = () => review(true);
    $('#errors').onchange = $('#compact').onchange = applyFilters;
    $('#nextGap').onclick = jumpGap;
    $('#toEnd').onclick = () => {
      const target = $(state.reviewing ? '#quitBtn' : '#submitBtn');
      target.scrollIntoView({ block: 'center' });
      target.focus({ preventScroll: true });
    };
    $('#single').onchange = e => {
      state.single = Number(e.target.value);
      $('#rangeGrid').hidden = !!state.single;
      updateStartNote();
    };
    $('#total').textContent = BANK.total;
    $('#againBtn').addEventListener('click', startExam);
    $('#reviewAgainBtn').addEventListener('click', startExam);
    $('#backHomeBtn').addEventListener('click', showSetup);
    $('#retryWrongBtn').addEventListener('click', () => { state.retryWrong = true; state.focusSize = 0; startExam(); });
    $('#copyFlaggedBtn').addEventListener('click', async () => {
      const text = flaggedAsText();
      try {
        await navigator.clipboard.writeText(text);
        toast('已複製到剪貼簿');
      } catch {
        openCopyDialog('題目回報清單', text);
        $('#reviewRecord').select();
        $('#reviewCopyStatus').textContent = '無法直接複製。可長按文字手動複製。';
      }
    });
    $('#clearFlaggedBtn').addEventListener('click', () => {
      if (confirm('清空回報清單？已回報過的題目會變回可再回報的狀態。')) {
        store.flagged = {}; saveStore(store); renderFlagged();
      }
    });
    $('#clearWrongBtn').addEventListener('click', () => {
      if (confirm('清空錯題本？要一併刪除歷次作答，可刪除練習檔。')) { store.wrong = {}; store.wrongGroups = {}; saveStore(store); renderWrongBook(); }
    });
    $('#fontBtn').addEventListener('click', () => {
      const body = document.body;
      if (body.classList.contains('fs-xl')) body.classList.remove('fs-xl');
      else if (body.classList.contains('fs-lg')) body.classList.replace('fs-lg','fs-xl');
      else body.classList.add('fs-lg');
    });
  }

  // ================= 初始化 =================
  // 標題、說明文字與「歷屆」連結依學制調整。
  function applyStageChrome() {
    document.title = STAGE.docTitle;
    const brand = $('.brand-text');
    if (brand) brand.textContent = STAGE.brand;
    const hero = $('.hero h1');
    if (hero) hero.textContent = STAGE.hero;
    const heroSub = $('.hero-sub');
    if (heroSub) heroSub.textContent = STAGE.heroSub;
    const past = $('#pastLink');
    if (past) {
      past.hidden = !STAGE.pastHref;
      if (STAGE.pastHref) past.href = STAGE.pastHref;
    }
    const seniorNote = $('#seniorNote');
    if (seniorNote) seniorNote.hidden = STAGE.key !== 'senior';
    if (STAGE.key === 'senior') {
      $('#focusFull').textContent = '用我的錯題出一回 · 46 題';
      $('#seniorWrittenLink').hidden = false;
      $('#pastLink strong')?.remove();
      const pastLabel = document.createElement('strong'); pastLabel.textContent = '歷屆學測／指考';
      $('#pastLink').prepend(pastLabel);
    }
    const juniorNote = $('#juniorNote');
    if (juniorNote) juniorNote.hidden = STAGE.key !== 'junior';
    $$('[data-stage-exam]').forEach(el => { el.textContent = STAGE.exam; });
  }

  function init() {
    if (!BANK) { $('#paper').textContent = '題庫載入失敗。'; return; }
    catalog = focusPractice.catalogFor(BANK.vols, answerKey, KINDS);
    bankEntries = new Map();
    BANK.vols.forEach(book => KINDS.forEach(kind => (book[kind] || []).forEach(entry => {
      bankEntries.set(entry.i, { kind, vol: book.vol, item: { ...entry, vol: book.vol } });
    })));
    syncWrongBook();
    renderProfile();
    applyStageChrome();
    $('#regularSetup').hidden = FIXED_ROUTE;
    $('#reviewSetup').hidden = !FIXED_ROUTE;
    if (PILOT_FORM) {
      $('#reviewSetup h2').textContent = `試測卷 ${PILOT_FORM.key} · ${PILOT_FORM.ids.length} 題`;
      $('#reviewSetup p').textContent = '英文1～5 的原創題，題型比照學測。全部作答完才能交卷，交卷後才看解答。不需要姓名或帳號；交卷後按「複製試測作答碼」，把那一段交給老師。';
      $('#startReview').textContent = '開始試測卷';
      $('#reviewSetup a[href="review-paper.txt"]').hidden = true;
      $('#reviewSetup a[href="index.html"]').href = 'index.html?stage=senior';
    }
    $('#liveBlock').hidden = !LIVE_API;
    $('#liveMode').checked = false;
    renderStageSwitch();
    renderSingleSelect();
    renderRangeGrid();
    renderModeRow();
    updateStartNote();
    renderWrongBook();
    renderHistory();
    renderFlagged();
    renderDraftStatus();
    bindStaticEvents();
    // 恢復「交卷後才能看」為預設；quitBtn 文案在非 review 模式下要還原
    $('#quitBtn').textContent = '放棄這份考卷';
    $('#submitBtn').hidden = false;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
