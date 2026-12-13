(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const yearSelect = byId('pastYear');
  const answerForm = byId('pastAnswerForm');
  const answers = byId('pastAnswers');
  const letters = ['A', 'B', 'C', 'D'];
  let exam;
  let picks = [];
  let submitted = false;

  const fileUrl = (id, action) => `https://drive.google.com/file/d/${id}/${action}`;
  const selectedExam = () => pastExams.find(entry => entry.year === Number(yearSelect.value));
  const storageKey = () => `g9em.cap.${exam.year}`;

  function readDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey()));
      if (Array.isArray(saved) && saved.length === exam.answers.length) {
        return saved.map(value => letters.includes(value) ? value : null);
      }
    } catch { /* Practice still works with local storage disabled. */ }
    return Array(exam.answers.length).fill(null);
  }

  function saveDraft() {
    try { localStorage.setItem(storageKey(), JSON.stringify(picks)); }
    catch { /* Practice still works with local storage disabled. */ }
  }

  function updateMeta() {
    const entry = selectedExam();
    byId('pastMeta').textContent = `西元 ${entry.year + 1911} 年 · 閱讀 ${entry.answers.length} 題`;
  }

  function updateProgress() {
    const count = picks.filter(Boolean).length;
    byId('pastProgress').textContent = `已答 ${count} / ${picks.length} 題`;
  }

  function renderAnswers() {
    answers.innerHTML = picks.map((choice, index) => {
      const number = index + 1;
      return `<fieldset class="past-row" data-index="${index}">
        <legend>第 ${number} 題</legend>
        <div class="past-options">
          ${letters.map(letter => `<label>
            <input type="radio" name="q${number}" value="${letter}" data-index="${index}" ${letter === choice ? 'checked' : ''}>
            <span>${letter}</span>
          </label>`).join('')}
        </div>
        <p class="past-correction" hidden></p>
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
    byId('pastTitle').textContent = `${exam.year} 年會考 · 英語閱讀`;
    byId('pastPaperLink').href = fileUrl(exam.paper, 'view');
    byId('pastOfficialKey').href = fileUrl(exam.reference, 'view');
    byId('pastOfficialNotes').href = fileUrl(exam.analysis, 'view');
    byId('paperPanel').open = true;
    const frame = document.createElement('iframe');
    frame.title = `${exam.year} 年國中教育會考官方英語閱讀試題本`;
    frame.src = fileUrl(exam.paper, 'preview');
    frame.loading = 'lazy';
    byId('pastPreview').replaceChildren(frame);
    renderAnswers();
    byId('pastTitle').focus();
  }

  function findGap() {
    const index = picks.findIndex(choice => !choice);
    if (index === -1) {
      byId('pastSubmit').focus();
      return;
    }
    answers.querySelector(`input[data-index="${index}"]`).focus();
    byId('pastProgress').textContent = `第 ${index + 1} 題尚未作答 · 已答 ${picks.filter(Boolean).length} / ${picks.length} 題`;
  }

  function grade() {
    if (submitted) return;
    if (picks.includes(null)) {
      findGap();
      return;
    }
    submitted = true;
    let correct = 0;
    answers.querySelectorAll('.past-row').forEach((row, index) => {
      const key = exam.answers[index];
      const credit = exam.credit.includes(index + 1);
      const ok = credit || picks[index] === key;
      if (ok) correct++;
      row.disabled = true;
      row.classList.toggle('past-wrong', !ok);
      row.classList.toggle('past-right', ok);
      const correction = row.querySelector('.past-correction');
      correction.textContent = credit
        ? `一律給分 · 你的答案 ${picks[index]} · 公告正解 ${key}`
        : `${ok ? '答對' : '答錯'} · 你的答案 ${picks[index]} · 正解 ${key}`;
      correction.hidden = false;
    });
    byId('pastScore').textContent = `答對 ${correct} / ${picks.length} 題`;
    byId('pastCredit').hidden = exam.credit.length === 0;
    if (exam.credit.length) {
      byId('pastCredit').textContent = '第 1 題依 112 年官方公告一律給分。';
    }
    byId('pastSubmit').hidden = true;
    byId('pastGap').hidden = true;
    byId('pastRetry').hidden = false;
    byId('pastResult').hidden = false;
    byId('pastScore').focus();
  }

  [...pastExams].reverse().forEach(entry => {
    yearSelect.add(new Option(`${entry.year} 年會考`, entry.year));
  });
  updateMeta();
  yearSelect.addEventListener('change', updateMeta);
  byId('pastSetup').addEventListener('submit', event => {
    event.preventDefault();
    openExam();
  });
  answerForm.addEventListener('change', event => {
    const choice = event.target;
    if (submitted || !choice.matches('.past-options input')) return;
    picks[Number(choice.dataset.index)] = choice.value;
    updateProgress();
    saveDraft();
  });
  answerForm.addEventListener('submit', event => {
    event.preventDefault();
    grade();
  });
  byId('pastGap').addEventListener('click', findGap);
  byId('pastOnlyWrong').addEventListener('change', event => {
    const onlyWrong = event.target.checked;
    byId('pastEmpty').hidden = !onlyWrong || Boolean(answers.querySelector('.past-wrong'));
    answers.querySelectorAll('.past-row').forEach(row => {
      row.hidden = onlyWrong && !row.classList.contains('past-wrong');
    });
  });
  byId('pastRetry').addEventListener('click', () => {
    picks.fill(null);
    saveDraft();
    resetResult();
    renderAnswers();
    answers.querySelector('input').focus();
  });
})();
