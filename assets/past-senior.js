(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const yearSelect = byId('pastYear');
  const answerForm = byId('pastAnswerForm');
  const answers = byId('pastAnswers');
  let exam;
  let picks = {}; // keyed by question number -> string (single letter) or array (Q49 multi-select)
  let submitted = false;

  const LETTERS = 'ABCDEFGHIJ';
  const pageUrl = (year, page) => `papers-senior/${year}/p${String(page).padStart(2, '0')}.webp`;
  const selectedExam = () => pastSeniorExams.find(entry => entry.year === Number(yearSelect.value));
  const storageKey = () => `g9em.cap.senior.${exam.year}`;

  // 每題可選字母數：1~20、31~46 為 4 選 1（A~D），21~30 為 10 選 1（A~J）。
  function optionsFor(num) {
    const range = exam.choiceRanges.find(([from, to]) => num >= from && num <= to);
    const count = range ? range[2] : 4;
    return LETTERS.slice(0, count).split('');
  }

  function itemList() {
    const list = [];
    for (let n = 1; n <= 46; n++) list.push({ num: n, mixed: false });
    list.push({ num: exam.mixed.q, mixed: true, options: exam.mixed.options });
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

  function updateMeta() {
    const entry = selectedExam();
    const s = entry.standards;
    byId('pastMeta').textContent = `西元 ${entry.year + 1911} 年 · 可作答 47 題（含 1 題多選）· 當年度英文五標 頂${s.top}／前${s.upper}／均${s.mean}／後${s.lower}／底${s.bottom}`;
  }

  function updateProgress() {
    const total = itemList().length;
    const count = itemList().filter(item => {
      const v = picks[item.num];
      return item.mixed ? Array.isArray(v) && v.length > 0 : !!v;
    }).length;
    byId('pastProgress').textContent = `已答 ${count} / ${total} 題`;
  }

  function renderPaper() {
    byId('pastPageCount').textContent = exam.pages;
    const frag = document.createDocumentFragment();
    for (let page = 1; page <= exam.pages; page++) {
      const figure = document.createElement('figure');
      figure.className = 'paper-page';
      figure.id = `paperPage${page}`;
      const img = document.createElement('img');
      img.src = pageUrl(exam.year, page);
      img.alt = `${exam.year} 年學測英文題本第 ${page} 頁`;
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
      const page = item.mixed ? undefined : exam.qpage[num - 1];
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
    picks = readDraft();
    resetResult();
    byId('pastWork').hidden = false;
    byId('pastTitle').textContent = `${exam.year} 年學測 · 英文`;
    byId('pastPaperLink').href = 'https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634';
    byId('paperPanel').open = true;
    renderPaper();
    renderAnswers();
    byId('pastTitle').focus();
  }

  function findGap() {
    const list = itemList();
    const index = list.findIndex(item => {
      const v = picks[item.num];
      return item.mixed ? !(Array.isArray(v) && v.length) : !v;
    });
    if (index === -1) {
      byId('pastSubmit').focus();
      return;
    }
    const row = answers.querySelector(`[data-num="${list[index].num}"] input`);
    if (row) row.focus();
    updateProgress();
  }

  function grade() {
    if (submitted) return;
    const list = itemList();
    const unanswered = list.some(item => {
      const v = picks[item.num];
      return item.mixed ? !(Array.isArray(v) && v.length) : !v;
    });
    if (unanswered) { findGap(); return; }
    submitted = true;
    let correct = 0;
    list.forEach(item => {
      const row = answers.querySelector(`[data-num="${item.num}"]`);
      let ok;
      let yourAnswer;
      let keyAnswer;
      if (item.mixed) {
        const picked = [...picks[item.num]].sort().join('');
        keyAnswer = [...exam.mixed.answer].sort().join('');
        yourAnswer = picked;
        ok = picked === keyAnswer;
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
      const note = pastSeniorExplanations[exam.year]?.[item.num - 1];
      const explanation = row.querySelector('.past-explanation');
      explanation.textContent = note ? '本站解說　' + note : '';
      explanation.hidden = !note;
    });
    const total = list.length;
    byId('pastScore').textContent = `答對 ${correct} / ${total} 題（不含第 47、48、50 題非選擇題）`;
    const s = exam.standards;
    byId('pastCompare').textContent = `${exam.year} 年英文考科五標（級分制）：頂標 ${s.top}、前標 ${s.upper}、均標 ${s.mean}、後標 ${s.lower}、底標 ${s.bottom}。本頁答對題數僅供對答案參考，無法直接換算級分。`;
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
    const rememberedYear = yearSelect.value;
    const exams = [...pastSeniorExams].reverse();
    yearSelect.replaceChildren(...exams.map(entry => new Option(`${entry.year} 年學測`, entry.year)));
    if (exams.some(entry => String(entry.year) === rememberedYear)) yearSelect.value = rememberedYear;
    updateMeta();
  }

  updateYears();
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
      const checked = [...answers.querySelectorAll(`input[name="mix${num}"]:checked`)].map(i => i.value);
      picks[num] = checked;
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
