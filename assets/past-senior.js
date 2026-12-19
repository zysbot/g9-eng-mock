(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const examSelect = byId('pastExam');
  const yearSelect = byId('pastYear');
  const answerForm = byId('pastAnswerForm');
  const answers = byId('pastAnswers');
  let exam;
  let picks = {}; // 題號 -> 單選字母，或混合題的字母陣列
  let submitted = false;
  let stats = {}; // 當年度官方逐題統計，無資料時為空物件

  const LETTERS = 'ABCDEFGHIJKL';
  const EXAM_NAME = { gsat: '學測', ast: '指考' };
  const OFFICIAL = 'https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634';
  const pageUrl = (entry, page) => `papers-senior/${entry.exam}/${String(entry.year).padStart(3, '0')}/p${String(page).padStart(2, '0')}.webp`;
  const examsOf = kind => pastSeniorExams.filter(entry => entry.exam === kind);
  const selectedExam = () => examsOf(examSelect.value).find(entry => entry.year === Number(yearSelect.value));
  const storageKey = () => `g9em.cap.senior.${exam.exam}.${exam.year}`;

  // 難易度分帶：依學測 111–115、指考 104–110 共 592 題的答對率分布訂定
  // （四分位：Q1=0.44、中位=0.54、Q3=0.64；最低十分位=0.33）。
  // 與國三版門檻不同，因為學測／指考英文整體明顯較難。
  function band(p) {
    if (p === null || p === undefined) return { label: '', cls: '' };
    if (p < 0.33) return { label: '全國最難一類', cls: 'lvl-hard' };
    if (p < 0.44) return { label: '偏難', cls: 'lvl-hard' };
    if (p < 0.64) return { label: '中等', cls: 'lvl-mid' };
    return { label: '偏易', cls: 'lvl-easy' };
  }

  const pct = p => `${Math.round(p * 100)}%`;

  // 每題可選字母數由 choiceRanges 決定（詞彙／閱讀 4 選 1；文意選填、篇章結構另有較多選項）。
  function optionsFor(num) {
    const range = exam.choiceRanges.find(([from, to]) => num >= from && num <= to);
    return LETTERS.slice(0, range ? range[2] : 4).split('');
  }

  function itemList() {
    const list = [];
    for (let n = 1; n <= exam.items; n++) list.push({ num: n, mixed: false });
    if (exam.mixed) list.push({ num: exam.mixed.q, mixed: true, options: exam.mixed.options });
    return list;
  }

  function readDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey()));
      if (saved && typeof saved === 'object') return saved;
    } catch { /* Practice still works with local storage disabled. */ }
    return {};
  }

  function saveDraft() {
    try { localStorage.setItem(storageKey(), JSON.stringify(picks)); }
    catch { /* Practice still works with local storage disabled. */ }
  }

  function answeredCount(entry) {
    const list = itemList();
    return list.filter(item => {
      const value = picks[item.num];
      return item.mixed ? Array.isArray(value) && value.length > 0 : !!value;
    }).length;
  }

  function updateMeta() {
    const entry = selectedExam();
    if (!entry) return;
    const parts = [`西元 ${entry.year + 1911} 年`, `可作答 ${entry.items + (entry.mixed ? 1 : 0)} 題`];
    if (entry.mixed) parts[1] += '（含 1 題多選）';
    if (entry.standards) {
      const s = entry.standards;
      parts.push(`當年度英文五標 頂${s.top}／前${s.upper}／均${s.mean}／後${s.lower}／底${s.bottom}`);
    }
    const total = entry.items + (entry.mixed ? 1 : 0);
    const coverage = (pastSeniorExplanations[entry.exam]?.[entry.year] || []).filter(Boolean).length;
    parts.push(`本站解說 ${coverage} / ${total} 題`);
    byId('pastMeta').textContent = parts.join(' · ');
  }

  function updateProgress() {
    byId('pastProgress').textContent = `已答 ${answeredCount()} / ${itemList().length} 題`;
  }

  function renderPaper() {
    byId('pastPageCount').textContent = exam.pages;
    const frag = document.createDocumentFragment();
    for (let page = 1; page <= exam.pages; page++) {
      const figure = document.createElement('figure');
      figure.className = 'paper-page';
      figure.id = `paperPage${page}`;
      const img = document.createElement('img');
      img.src = pageUrl(exam, page);
      img.alt = `${exam.year} 年${EXAM_NAME[exam.exam]}英文題本第 ${page} 頁`;
      img.loading = page > 2 ? 'lazy' : 'eager';
      img.decoding = 'async';
      const caption = document.createElement('figcaption');
      caption.textContent = `第 ${page} 頁 / 共 ${exam.pages} 頁`;
      figure.append(img, caption);
      frag.append(figure);
    }
    byId('pastPreview').replaceChildren(frag);
  }

  function showPage(page) {
    const target = byId(`paperPage${page}`);
    if (!target) return;
    byId('paperPanel').open = true;
    target.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function groupTag(num) {
    const group = exam.groups.find(([from, to]) => num >= from && num <= to);
    return group ? `題組 ${group[0]}–${group[1]}` : '單題';
  }

  function renderAnswers() {
    answers.innerHTML = itemList().map(item => {
      const num = item.num;
      const page = item.mixed ? 10 : exam.qpage[num - 1];
      const tag = item.mixed ? '多選・混合題' : groupTag(num);
      const opts = item.mixed ? LETTERS.slice(0, item.options).split('') : optionsFor(num);
      const picked = picks[num];
      const optionsHtml = opts.map(letter => {
        if (item.mixed) {
          const checked = Array.isArray(picked) && picked.includes(letter);
          return `<label>
            <input type="checkbox" name="mix${num}" value="${letter}" data-num="${num}" data-mixed="1" ${checked ? 'checked' : ''}>
            <span>${letter}</span>
          </label>`;
        }
        return `<label>
          <input type="radio" name="q${num}" value="${letter}" data-num="${num}" ${letter === picked ? 'checked' : ''}>
          <span>${letter}</span>
        </label>`;
      }).join('');
      return `<fieldset class="past-row" data-num="${num}">
        <legend>第 ${num} 題${item.mixed ? '（可複選）' : ''}</legend>
        <div class="past-rowhead">
          <span class="past-tag">${tag}</span>
          ${page ? `<button type="button" class="linkish past-topage" data-page="${page}">看第 ${page} 頁</button>` : ''}
        </div>
        <div class="past-options">${optionsHtml}</div>
        <p class="past-correction" hidden></p>
        <p class="past-explanation" hidden></p>
        <p class="past-stat" hidden></p>
      </fieldset>`;
    }).join('');
    updateProgress();
  }

  function resetResult() {
    submitted = false;
    byId('pastOnlyWrong').checked = false;
    byId('pastEmpty').hidden = true;
    byId('pastResult').hidden = true;
    byId('pastRetry').hidden = true;
    byId('pastSubmit').hidden = false;
    byId('pastGap').hidden = false;
  }

  function openExam() {
    exam = selectedExam();
    stats = (typeof pastSeniorStats !== 'undefined' && pastSeniorStats[exam.exam]?.[exam.year]) || {};
    picks = readDraft();
    resetResult();
    byId('pastWork').hidden = false;
    byId('pastTitle').textContent = `${exam.year} 年${EXAM_NAME[exam.exam]} · 英文`;
    byId('pastPaperLink').href = exam.exam === 'ast' ? 'https://www.ceec.edu.tw/xmfile?xsmsid=0J052427633128416650' : OFFICIAL;
    byId('paperPanel').open = true;
    const baseNote = exam.nonSelective
      ? `第 ${exam.nonSelective.join('、')} 題為非選擇題，不列入本頁計分，請對照官方試題本自行作答練習。`
      : '本卷非選擇題（中譯英、英文作文）不列入本頁計分，請對照官方試題本自行練習。';
    byId('seniorResultNote').textContent = stats.p
      ? baseNote + ' 批改後每題會附上大考中心公布的全國答對率與鑑別度。'
      : baseNote + ' 本年度大考中心未公布（或僅有掃描檔）逐題統計，批改後不會顯示答對率。';
    renderPaper();
    renderAnswers();
    byId('pastTitle').focus();
  }

  // 官方統計列：答對率（含難易度分帶）、鑑別度，答錯時再補一句低分組的同款誤答比例。
  function statLine(item, ok) {
    const source = item.mixed ? stats.mixed : stats;
    if (!source) return '';
    const index = item.mixed ? null : item.num - 1;
    const p = item.mixed ? source.p : (source.p ? source.p[index] : null);
    if (p === null || p === undefined) return '';
    const d = item.mixed ? source.d : (source.d ? source.d[index] : null);
    const info = band(p);
    const bits = [`全國答對率 ${pct(p)}（${info.label}）`];
    if (d !== null && d !== undefined) bits.push(`鑑別度 ${d.toFixed(2)}`);
    if (!ok && !item.mixed) {
      const low = source.optLow ? source.optLow[index] : null;
      const chosen = optionsFor(item.num).indexOf(picks[item.num]);
      if (low && chosen >= 0 && low[chosen] !== undefined) {
        bits.push(`全國低分組有 ${Math.round(low[chosen])}% 也選 ${picks[item.num]}`);
      }
    }
    return bits.join('　·　');
  }

  function findGap() {
    const list = itemList();
    const next = list.find(item => {
      const value = picks[item.num];
      return item.mixed ? !(Array.isArray(value) && value.length) : !value;
    });
    if (!next) {
      byId('pastSubmit').focus();
      return;
    }
    const input = answers.querySelector(`[data-num="${next.num}"] input`);
    if (input) input.focus();
    byId('pastProgress').textContent = `第 ${next.num} 題尚未作答 · 已答 ${answeredCount()} / ${list.length} 題`;
  }

  function grade() {
    if (submitted) return;
    const list = itemList();
    const missing = list.some(item => {
      const value = picks[item.num];
      return item.mixed ? !(Array.isArray(value) && value.length) : !value;
    });
    if (missing) { findGap(); return; }
    submitted = true;
    let correct = 0;
    list.forEach(item => {
      const row = answers.querySelector(`[data-num="${item.num}"]`);
      let ok;
      let yourAnswer;
      let keyAnswer;
      if (item.mixed) {
        yourAnswer = [...picks[item.num]].sort().join('');
        keyAnswer = [...exam.mixed.answer].sort().join('');
        ok = yourAnswer === keyAnswer;
      } else {
        yourAnswer = picks[item.num];
        keyAnswer = exam.answers[item.num - 1];
        ok = yourAnswer === keyAnswer;
      }
      if (ok) correct++;
      row.querySelectorAll('input').forEach(input => { input.disabled = true; });
      row.classList.toggle('past-wrong', !ok);
      row.classList.toggle('past-right', ok);
      const correction = row.querySelector('.past-correction');
      correction.textContent = `${ok ? '答對' : '答錯'} · 你的答案 ${yourAnswer} · 正解 ${keyAnswer}`;
      correction.hidden = false;
      const note = pastSeniorExplanations[exam.exam]?.[exam.year]?.[item.num - 1];
      const explanation = row.querySelector('.past-explanation');
      explanation.textContent = note ? '本站解說　' + note : '';
      explanation.hidden = !note;
      const stat = row.querySelector('.past-stat');
      const text = statLine(item, ok);
      stat.textContent = text;
      stat.hidden = !text;
    });
    byId('pastScore').textContent = `答對 ${correct} / ${list.length} 題`;
    byId('pastCompare').textContent = exam.standards
      ? `${exam.year} 年英文考科五標（級分制）：頂標 ${exam.standards.top}、前標 ${exam.standards.upper}、均標 ${exam.standards.mean}、後標 ${exam.standards.lower}、底標 ${exam.standards.bottom}。本頁答對題數僅供對答案參考，無法直接換算級分。`
      : '本頁答對題數僅供對答案參考，當年度成績標準待補。';
    byId('pastSubmit').hidden = true;
    byId('pastGap').hidden = true;
    byId('pastRetry').hidden = false;
    byId('pastResult').hidden = false;
    byId('pastScore').focus();
  }

  function applyFilters() {
    const onlyWrong = byId('pastOnlyWrong').checked;
    let shown = 0;
    answers.querySelectorAll('.past-row').forEach(row => {
      const hide = onlyWrong && !row.classList.contains('past-wrong');
      row.hidden = hide;
      if (!hide) shown++;
    });
    byId('pastEmpty').hidden = !onlyWrong || shown > 0;
  }

  function updateYears() {
    const remembered = yearSelect.value;
    const list = [...examsOf(examSelect.value)].reverse();
    const label = EXAM_NAME[examSelect.value];
    yearSelect.replaceChildren(...list.map(entry => new Option(`${entry.year} 年${label}`, entry.year)));
    if (list.some(entry => String(entry.year) === remembered)) yearSelect.value = remembered;
    updateMeta();
  }

  updateYears();
  examSelect.addEventListener('change', updateYears);
  yearSelect.addEventListener('change', updateMeta);
  byId('pastSetup').addEventListener('submit', event => {
    event.preventDefault();
    openExam();
  });
  answerForm.addEventListener('change', event => {
    const input = event.target;
    if (submitted || !input.matches('.past-options input')) return;
    const num = Number(input.dataset.num);
    if (input.dataset.mixed) {
      picks[num] = [...answers.querySelectorAll(`input[name="mix${num}"]:checked`)].map(i => i.value);
    } else {
      picks[num] = input.value;
    }
    updateProgress();
    saveDraft();
  });
  answerForm.addEventListener('submit', event => {
    event.preventDefault();
    grade();
  });
  answerForm.addEventListener('click', event => {
    const button = event.target.closest('.past-topage');
    if (button) showPage(Number(button.dataset.page));
  });
  byId('pastGap').addEventListener('click', findGap);
  byId('pastOnlyWrong').addEventListener('change', applyFilters);
  byId('pastRetry').addEventListener('click', () => {
    picks = {};
    saveDraft();
    resetResult();
    renderAnswers();
    answers.querySelector('input').focus();
  });
})();
