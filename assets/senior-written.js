/* Original senior mixed/written practice. No remote answer submission or automated essay grades. */
(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const form = $('#writtenForm'), status = $('#writtenStatus'), select = $('#writtenVolume');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const letter = i => String.fromCharCode(65 + i);
  const key = (() => {
    try {
      const p=JSON.parse(localStorage.getItem('g9em.profiles.v1') || '{}');
      return 'g9em.s1.written.v1.' + (p.ids?.includes(p.current) ? p.current : 'default');
    } catch { return 'g9em.s1.written.v1.default'; }
  })();
  let store = {};
  try { store = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch {}
  let packs, pack;
  const wordCount = value => (value.trim().match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []).length;
  const fields = ['fill0','fill1','short','translation0','translation1','essay'];
  function snapshot() {
    const data = Object.fromEntries(fields.map(id => [id, form.elements[id].value]));
    data.multi = Array.from(form.querySelectorAll('[name="multi"]:checked'), el => Number(el.value));
    return data;
  }
  function save() {
    if (!pack) return;
    store[pack.vol] = snapshot();
    try { localStorage.setItem(key, JSON.stringify(store)); status.textContent='已保存在目前瀏覽器。'; }
    catch { status.textContent='此瀏覽器無法保存草稿；目前仍可作答，但離開頁面可能遺失。'; }
    const count=wordCount(form.elements.essay.value);
    $('#essayCount').textContent = count + ' 字' + (count < 120 ? '（學測練習建議至少 120 字）' : '（已達 120 字）');
  }
  function textQuestion(id, title, q, rows = 3) {
    return `<div class="qitem"><label for="${id}"><strong>${esc(title)}</strong><p class="qtext">${esc(q)}</p></label><textarea class="written-answer" name="${id}" id="${id}" rows="${rows}" maxlength="${id==='essay'?6000:1000}" required></textarea></div>`;
  }
  function open(vol) {
    pack = packs.find(p => p.vol === Number(vol)) || packs[0];
    select.value = String(pack.vol);
    const saved=store[pack.vol] || {};
    $('#writtenPaper').innerHTML = `
      <section class="block qcard"><h2>混合題 · ${esc(pack.title)}</h2><div class="passage"><div class="en">${esc(pack.passage)}</div></div>
      ${pack.fill.map((item,i) => textQuestion('fill'+i,'第 '+(47+i)+' 題',item.q,1)).join('')}
      <fieldset class="qitem"><legend><strong>第 49 題 · 複選（選兩項）</strong></legend><p>${esc(pack.multiple.q)}</p>
        ${pack.multiple.options.map((option,i)=>`<label class="written-option"><input type="checkbox" name="multi" value="${i}"> <span>${letter(i)}. ${esc(option)}</span></label>`).join('')}</fieldset>
      ${textQuestion('short','第 50 題 · 英文簡答',pack.short.q,4)}</section>
      <section class="block qcard"><h2>中譯英</h2>${pack.translation.map((item,i)=>textQuestion('translation'+i,'第 '+(i+1)+' 句',item.q,3)).join('')}</section>
      <section class="block qcard"><h2>英文作文</h2>${textQuestion('essay','兩段短文',pack.essay.q,12)}<p id="essayCount" class="muted">0 字</p></section>`;
    for (const id of fields) if(typeof saved[id]==='string') form.elements[id].value=saved[id];
    form.querySelectorAll('[name="multi"]').forEach(el=>{el.checked=Array.isArray(saved.multi) && saved.multi.includes(Number(el.value));});
    $('#writtenFeedback').hidden = true; $('#writtenFeedback').replaceChildren(); $('#writtenNextRow').hidden=true;
    form.hidden=false;save();
  }
  function compareBlock(label, choice, reference, why, verdict='') {
    return `<section class="qcard written-comparison"><h3>${esc(label)}${verdict?' · '+esc(verdict):''}</h3><p><strong>我的答案</strong></p><p class="written-copy en">${esc(choice)}</p><p><strong>參考答案／範例</strong></p><p class="written-copy en">${esc(reference)}</p><p>${esc(why)}</p></section>`;
  }
  function review(e) {
    e.preventDefault();
    const response=snapshot();
    const incomplete=fields.find(id=>!response[id].trim());
    if(incomplete){status.textContent='請先填寫每個作答欄位。';form.elements[incomplete].focus();return;}
    if(response.multi.length!==2){status.textContent='第 49 題需要選兩項。';form.querySelector('[name="multi"]').focus();return;}
    save();
    const normalize=s=>s.trim().toLowerCase().replace(/[.!?]$/,'');
    const multiOK=response.multi.every(x=>pack.multiple.correct.includes(x)) && response.multi.length===pack.multiple.correct.length;
    const f=pack.fill.map((item,i)=>compareBlock('第 '+(47+i)+' 題',response['fill'+i],item.answer,item.why,normalize(response['fill'+i])===normalize(item.answer)?'正確':'待核對'));
    f.push(compareBlock('第 49 題',response.multi.map(i=>letter(i)+'. '+pack.multiple.options[i]).join('\n'),pack.multiple.correct.map(i=>letter(i)+'. '+pack.multiple.options[i]).join('\n'),pack.multiple.why,multiOK?'全對':'未全對'));
    f.push(compareBlock('第 50 題 · 自我檢查',response.short,pack.short.answer,pack.short.why));
    pack.translation.forEach((item,i)=>f.push(compareBlock('中譯英 '+(i+1)+' · 自我檢查',response['translation'+i],item.answer,item.why)));
    f.push(compareBlock('英文作文 · 自我檢查',response.essay,pack.essay.model,'自己的作文可以與範文不同，請依下列檢查要點逐項確認。'));
    const count=wordCount(response.essay);
    $('#writtenFeedback').innerHTML=`<h2 tabindex="-1">作答檢討</h2><p class="muted">下列不是官方分數。開放式答案有多種合理表達，請由自己或老師依語意、句法與篇章檢核。</p>${f.join('')}<section class="qcard"><h3>作文自我檢查（${count} 字）</h3>${pack.essay.checks.map(c=>`<label class="written-option"><input type="checkbox"> <span>${esc(c)}</span></label>`).join('')}<label class="written-option"><input type="checkbox" ${count>=120?'checked':''}> <span>至少 120 個英文單字。</span></label></section>`;
    $('#writtenFeedback').hidden=false;$('#writtenNextRow').hidden=false;
    $('#writtenNext').textContent=pack.vol===5?'回英文1練習':'下一冊練習';
    $('#writtenFeedback h2').focus();
    $('#writtenFeedback').scrollIntoView({block:'start'});
  }
  async function init() {
    try {
      const response=await fetch('content/senior-written.json?v=1');
      if(!response.ok) throw Error('資料讀取失敗');
      packs=await response.json();
      if(!Array.isArray(packs)||packs.length!==5) throw Error('資料不完整');
      select.replaceChildren(...packs.map(p=>new Option('英文'+p.vol+' · '+p.title,p.vol)));
      select.onchange=()=>open(select.value);
      form.addEventListener('input',()=>{
        if(!$('#writtenFeedback').hidden){$('#writtenFeedback').hidden=true;$('#writtenNextRow').hidden=true;$('#writtenFeedback').replaceChildren();}
        save();
      });
      form.addEventListener('submit',review);
      $('#writtenReset').onclick=()=>{if(confirm('確定清除本冊已輸入的答案？')){delete store[pack.vol];open(pack.vol);}};
      $('#writtenNext').onclick=()=>{open(pack.vol===5?1:pack.vol+1);window.scrollTo({top:0});};
      const asked=Number(new URLSearchParams(location.search).get('vol'));
      open(packs.some(p=>p.vol===asked)?asked:1);
    } catch { status.textContent='無法載入題目，請重新整理再試。'; }
  }
  init();
})();
