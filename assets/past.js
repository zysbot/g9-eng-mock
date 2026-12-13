(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const modeSelect = byId('pastMode');
  const yearSelect = byId('pastYear');
  const answerForm = byId('pastAnswerForm');
  const answers = byId('pastAnswers');
  const choices = () => listening ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
  let listening = false;
  let audioFiles = [];
  let audioUrl;
  let pdfUrl;
  let exam;
  let stats;
  let picks = [];
  let submitted = false;

  const fileUrl = (id, action) => `https://drive.google.com/file/d/${id}/${action}`;
  const pageUrl = (year, page) => `papers/${year}/p${String(page).padStart(2, '0')}.webp`;
  const selectedExam = () => pastExams.find(entry => entry.year === Number(yearSelect.value));
  const storageKey = () => `g9em.cap.${exam.year}${listening ? ".listening" : ""}`;
  const pct = value => `${Math.round(value * 100)}%`;

  // 官方通過率愈低代表該題愈難。分段只是為了讀起來直覺，不是官方分類。
  function band(p) {
    if (p === null || p === undefined) return { label: '', cls: '' };
    if (p < 0.4) return { label: '全國最難一類', cls: 'lvl-hard' };
    if (p < 0.5) return { label: '偏難', cls: 'lvl-hard' };
    if (p < 0.7) return { label: '中等', cls: 'lvl-mid' };
    return { label: '偏易', cls: 'lvl-easy' };
  }

  function readDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey()));
      if (Array.isArray(saved) && saved.length === exam.items) {
        return saved.map(value => choices().includes(value) ? value : null);
      }
    } catch { /* Practice still works with local storage disabled. */ }
    return Array(exam.items).fill(null);
  }

  function saveDraft() {
    try { localStorage.setItem(storageKey(), JSON.stringify(picks)); }
    catch { /* Practice still works with local storage disabled. */ }
  }

  function updateMeta() {
    const entry = selectedExam();
    if (modeSelect.value === "listening") {
      const l = entry.listening;
      byId("pastMeta").textContent = `西元 ${entry.year + 1911} 年 · 聽力 ${l.answers.length} 題 · 全國平均答對 ${l.natAvg} 題 · 基礎門檻 ${l.cut} 題`;
      return;
    }
    const parts = [
      `西元 ${entry.year + 1911} 年`,
      `閱讀 ${entry.items} 題`,
      `全國平均答對 ${entry.natAvg} 題`,
      `精熟門檻 ${entry.cut[0]} 題`
    ];
    byId('pastMeta').textContent = parts.join(' · ');
  }

  function updateProgress() {
    const count = picks.filter(Boolean).length;
    byId('pastProgress').textContent = `已答 ${count} / ${picks.length} 題`;
  }

  function renderPaper() {
    byId('pastPageCount').textContent = exam.pages;
    const link = byId('pastPaperLink');
    link.hidden = !exam.drive;
    if (exam.drive) link.href = fileUrl(exam.drive.paper, 'view');
    const frag = document.createDocumentFragment();
    for (let page = 1; page <= exam.pages; page++) {
      const figure = document.createElement('figure');
      figure.className = 'paper-page';
      figure.id = `paperPage${page}`;
      const img = document.createElement('img');
      img.src = pageUrl(exam.year, page);
      img.alt = `${exam.year} 年會考英語閱讀題本第 ${page} 頁`;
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

  function renderAnswers() {
    answers.innerHTML = picks.map((choice, index) => {
      const number = index + 1;
      const page = exam.qpage?.[index];
      const group = exam.groups.find(([from, to]) => number >= from && number <= to);
      const tag = group ? `題組 ${group[0]}–${group[1]}` : '單題';
      return `<fieldset class="past-row" data-index="${index}">
        <legend>第 ${number} 題</legend>
        <div class="past-rowhead">
          ${listening ? "" : `<span class="past-tag">${tag}</span>
          <button type="button" class="linkish past-topage" data-page="${page}">看第 ${page} 頁</button>`}
        </div>
        <div class="past-options">
          ${choices().map(letter => `<label>
            <input type="radio" name="q${number}" value="${letter}" data-index="${index}" ${letter === choice ? 'checked' : ''}>
            <span>${letter}</span>
          </label>`).join('')}
        </div>
        <p class="past-correction" hidden></p>
        <p class="past-stat" hidden></p>
      </fieldset>`;
    }).join('');
    updateProgress();
  }

  function resetResult() {
    submitted = false;
    byId('pastOnlyWrong').checked = false;
    byId('pastOnlyHard').checked = false;
    byId('pastEmpty').hidden = true;
    byId('pastResult').hidden = true;
    byId('pastRetry').hidden = true;
    byId('pastSubmit').hidden = false;
    byId('pastGap').hidden = false;
    byId('pastObjBreak').replaceChildren();
  }

  function openExam() {
    const entry = selectedExam();
    listening = modeSelect.value === 'listening';
    exam = listening
      ? { ...entry, credit: [], items: entry.listening.answers.length, answers: entry.listening.answers }
      : entry;
    stats = (listening ? pastListenStats[exam.year] : pastStats[exam.year]) || {};
    hideListeningFiles();
    byId('pastListeningTools').hidden = !listening;
    byId('pastOnlyHardLabel').hidden = false;
    byId('readingResultNote').hidden = listening;
    byId('pastGrade').hidden = false;
    byId('pastCompare').hidden = false;
    picks = readDraft();
    resetResult();
    byId('pastWork').hidden = false;
    byId('pastTitle').textContent = `${exam.year} 年會考 · 英語${listening ? "聽力" : "閱讀"}`;
    const links = byId('pastOfficialLinks');
    links.hidden = !exam.drive;
    if (exam.drive) {
      byId('pastOfficialKey').href = fileUrl(exam.drive.reference, 'view');
      byId('pastOfficialNotes').href = fileUrl(exam.drive.analysis, 'view');
    }
    byId('paperPanel').open = true;
    byId('pastPaperNote').hidden = listening;
    const paperLink = byId('pastPaperLink');
    paperLink.textContent = listening ? '下載官方題本與音檔 ↗' : '另開官方題本 ↗';
    if (listening) {
      paperLink.hidden = false;
      paperLink.href = fileUrl(entry.listening.bundle, 'view');
      byId('pastPreview').replaceChildren();
    } else {
      renderPaper();
    }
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

  // 當年度官方閱讀等級切點：精熟下限與待加強上限。
  function readingGrade(correct) {
    const [advanced, basicFloor] = exam.cut;
    if (correct >= advanced) return '精熟';
    if (correct > basicFloor) return '基礎';
    return '待加強';
  }

  function statLine(index, ok) {
    const p = stats.p ? stats.p[index] : null;
    if (p === null || p === undefined) return '';
    const d = stats.d ? stats.d[index] : null;
    const info = band(p);
    const bits = [`全國通過率 ${pct(p)}（${info.label}）`];
    if (d !== null && d !== undefined) bits.push(`鑑別度 ${d.toFixed(2)}`);
    if (stats.obj && stats.obj[index] !== null && stats.obj[index] !== undefined) {
      bits.push(`評量目標：${pastObjectives[stats.obj[index]]}`);
    }
    if (!ok && stats.optLow && stats.optLow[index]) {
      const chosen = choices().indexOf(picks[index]);
      const share = stats.optLow[index][chosen];
      if (share !== undefined) bits.push(`全國「待加強」考生有 ${share.toFixed(0)}% 也選 ${picks[index]}`);
    }
    return bits.join('　·　');
  }

  function objectiveBreakdown(results) {
    if (!stats.obj) return;
    const buckets = new Map();
    results.forEach(({ index, ok }) => {
      const key = stats.obj[index];
      if (key === null || key === undefined) return;
      const bucket = buckets.get(key) || { right: 0, total: 0 };
      bucket.total++;
      if (ok) bucket.right++;
      buckets.set(key, bucket);
    });
    if (!buckets.size) return;
    const rows = [...buckets.entries()]
      .sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total)
      .map(([key, value]) => `<li><span>${pastObjectives[key]}</span><b>${value.right}/${value.total}</b></li>`)
      .join('');
    const wrap = document.createElement('div');
    wrap.className = 'past-objbreak';
    wrap.innerHTML = `<h4>依官方評量目標分類（由弱到強）</h4><ul>${rows}</ul>`;
    byId('pastObjBreak').replaceChildren(wrap);
  }

  function grade() {
    if (submitted) return;
    if (picks.includes(null)) {
      findGap();
      return;
    }
    submitted = true;
    let correct = 0;
    const results = [];
    answers.querySelectorAll('.past-row').forEach((row, index) => {
      const key = exam.answers[index];
      const credit = exam.credit.includes(index + 1);
      const ok = credit || picks[index] === key;
      if (ok) correct++;
      results.push({ index, ok });
      row.disabled = true;
      row.classList.toggle('past-wrong', !ok);
      row.classList.toggle('past-right', ok);
      const p = stats.p ? stats.p[index] : null;
      row.classList.toggle('past-hard', p !== null && p !== undefined && p < 0.5);
      const correction = row.querySelector('.past-correction');
      correction.textContent = credit
        ? `一律給分 · 你的答案 ${picks[index]} · 公告正解 ${key}`
        : `${ok ? '答對' : '答錯'} · 你的答案 ${picks[index]} · 正解 ${key}`;
      correction.hidden = false;
      const stat = row.querySelector('.past-stat');
      const text = statLine(index, ok);
      stat.textContent = text;
      stat.hidden = !text;
    });
    byId('pastScore').textContent = `答對 ${correct} / ${picks.length} 題`;
    if (listening) {
      const l = exam.listening;
      const level = correct >= l.cut ? '基礎' : '待加強';
      byId('pastGrade').textContent = `依 ${exam.year} 年官方聽力切點，這個成績落在「${level}」（基礎 ≥ ${l.cut} 題）。會考聽力只分基礎與待加強兩級。`;
      const diff = correct - l.natAvg;
      const wording = diff >= 0 ? `高於全國平均 ${diff.toFixed(1)} 題` : `低於全國平均 ${Math.abs(diff).toFixed(1)} 題`;
      byId('pastCompare').textContent = `當年度全國平均答對 ${l.natAvg} 題，你${wording}。當年度聽力基礎 ${l.grade['基礎']}%、待加強 ${l.grade['待加強']}%。`;
    } else {
      byId('pastGrade').textContent = `依 ${exam.year} 年官方閱讀切點，這個成績落在「${readingGrade(correct)}」（精熟 ≥ ${exam.cut[0]} 題，待加強 ≤ ${exam.cut[1]} 題）。`;
      const diff = correct - exam.natAvg;
      const wording = diff >= 0 ? `高於全國平均 ${diff.toFixed(1)} 題` : `低於全國平均 ${Math.abs(diff).toFixed(1)} 題`;
      byId('pastCompare').textContent = `當年度全國平均答對 ${exam.natAvg} 題，你${wording}。當年度閱讀精熟 ${exam.gradeR['精熟']}%、待加強 ${exam.gradeR['待加強']}%。`;
    }
    byId('pastCredit').hidden = exam.credit.length === 0;
    if (exam.credit.length) {
      byId('pastCredit').textContent = `第 ${exam.credit.join('、')} 題依 ${exam.year} 年官方公告一律給分。`;
    }
    objectiveBreakdown(results);
    byId('pastSubmit').hidden = true;
    byId('pastGap').hidden = true;
    byId('pastRetry').hidden = false;
    byId('pastResult').hidden = false;
    byId('pastScore').focus();
  }

  function applyFilters() {
    const onlyWrong = byId('pastOnlyWrong').checked;
    const onlyHard = byId('pastOnlyHard').checked;
    let shown = 0;
    answers.querySelectorAll('.past-row').forEach(row => {
      const hide = (onlyWrong && !row.classList.contains('past-wrong'))
        || (onlyHard && !row.classList.contains('past-hard'));
      row.hidden = hide;
      if (!hide) shown++;
    });
    byId('pastEmpty').hidden = !(onlyWrong || onlyHard) || shown > 0;
  }

  function updateYears() {
    const rememberedYear = yearSelect.value;
    const includesListening = modeSelect.value === 'listening';
    const exams = [...pastExams].reverse().filter(entry => !includesListening || entry.listening);
    yearSelect.replaceChildren(...exams.map(entry => new Option(`${entry.year} 年會考`, entry.year)));
    if (exams.some(entry => String(entry.year) === rememberedYear)) yearSelect.value = rememberedYear;
    updateMeta();
  }

  function hideListeningFiles() {
    const player = byId('listeningPlayer');
    player.pause();
    player.removeAttribute('src');
    player.hidden = true;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    audioUrl = pdfUrl = undefined;
    audioFiles = [];
    byId('listeningAudioFiles').value = '';
    byId('listeningPdf').value = '';
    byId('listeningTrackRow').hidden = true;
  }

  function loadTrack() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    const file = audioFiles[Number(byId('listeningTrack').value)];
    const player = byId('listeningPlayer');
    if (!file) {
      player.pause();
      player.removeAttribute('src');
      player.hidden = true;
      return;
    }
    player.src = audioUrl = URL.createObjectURL(file);
    player.hidden = false;
  }

  byId('listeningPdf').addEventListener('change', event => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    const file = event.target.files[0];
    byId('pastPreview').replaceChildren();
    if (!file) return;
    const frame = document.createElement('iframe');
    frame.title = `${exam.year} 年聽力試題本`;
    frame.src = pdfUrl = URL.createObjectURL(file);
    byId('pastPreview').append(frame);
  });
  byId('listeningAudioFiles').addEventListener('change', event => {
    audioFiles = [...event.target.files].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant', {numeric:true}));
    byId('listeningTrack').replaceChildren(...audioFiles.map((file, index) => new Option(file.name, index)));
    byId('listeningTrackRow').hidden = audioFiles.length < 2;
    loadTrack();
  });
  byId('listeningTrack').addEventListener('change', loadTrack);
  updateYears();
  modeSelect.addEventListener('change', updateYears);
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
  answerForm.addEventListener('click', event => {
    const button = event.target.closest('.past-topage');
    if (button) showPage(Number(button.dataset.page));
  });
  byId('pastGap').addEventListener('click', findGap);
  byId('pastOnlyWrong').addEventListener('change', applyFilters);
  byId('pastOnlyHard').addEventListener('change', applyFilters);
  byId('pastRetry').addEventListener('click', () => {
    picks.fill(null);
    saveDraft();
    resetResult();
    renderAnswers();
    answers.querySelector('input').focus();
  });
})();
