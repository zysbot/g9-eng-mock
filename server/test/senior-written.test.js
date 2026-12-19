const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const packs=JSON.parse(read('content/senior-written.json'));
let JSDOM;try{({JSDOM}=require('jsdom'));}catch{}
test('混合與寫作：五冊各一份，篇幅及題型完整，答案字出現在文章',()=>{
  assert.deepEqual(packs.map(p=>p.vol),[1,2,3,4,5]);
  for(const p of packs){
    assert.ok(p.passage.split(/\s+/).length>=180 && p.passage.split(/\s+/).length<=400);
    assert.equal(p.fill.length,2);
    for(const f of p.fill){assert.ok(p.passage.toLowerCase().split(/[^a-z]+/).includes(f.answer));assert.ok(f.why.length>10);}
    assert.equal(p.multiple.options.length,5);assert.equal(new Set(p.multiple.correct).size,2);
    assert.ok(p.multiple.correct.every(i=>i>=0&&i<5));
    assert.equal(p.translation.length,2);assert.ok(p.short.answer&&p.short.why);
    assert.ok(p.essay.model.split(/\s+/).length>=120);assert.ok(p.essay.model.includes('\n\n'));
  }
});
test('混合與寫作：填答、答案鎖定、複選數、解說、續答及下一冊', {skip:!JSDOM&&'jsdom 未安裝'},async t=>{
  const dom=new JSDOM(read('senior-written.html'),{url:'https://zysbot.github.io/g9-eng-mock/senior-written.html?vol=5',runScripts:'outside-only'});
  t.after(()=>dom.window.close());const w=dom.window,$=s=>w.document.querySelector(s);
  w.fetch=async()=>({ok:true,json:async()=>packs});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
  w.eval(read('assets/senior-written.js'));await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal($('#writtenVolume').value,'5');assert.equal($('#writtenForm').hidden,false);
  assert.equal($('#writtenFeedback').textContent,'');
  const form=$('#writtenForm');
  const p=packs[4];
  const values={fill0:p.fill[0].answer,fill1:p.fill[1].answer,short:p.short.answer,translation0:p.translation[0].answer,translation1:p.translation[1].answer,essay:p.essay.model};
  for(const [id,text] of Object.entries(values))form.elements[id].value=text;
  form.dispatchEvent(new w.Event('submit',{cancelable:true}));
  assert.equal($('#writtenFeedback').hidden,true);
  assert.match($('#writtenStatus').textContent,/選兩項/);
  p.multiple.correct.forEach(i=>form.querySelector(`[name=multi][value="${i}"]`).checked=true);
  form.dispatchEvent(new w.Event('input'));
  form.dispatchEvent(new w.Event('submit',{cancelable:true}));
  assert.equal($('#writtenFeedback').hidden,false);assert.equal($('#writtenFeedback').querySelectorAll('.written-comparison').length,7);
  assert.match($('#writtenFeedback').textContent,/未必|不是官方分數/);
  assert.match($('#writtenFeedback').textContent,/全對/);
  assert.equal(JSON.parse(w.localStorage.getItem('g9em.s1.written.v1.default'))[5].essay,p.essay.model);
  $('#writtenNext').click();assert.equal($('#writtenVolume').value,'1');assert.equal($('#writtenFeedback').hidden,true);
  $('#writtenVolume').value='5';$('#writtenVolume').dispatchEvent(new w.Event('change'));
  assert.equal(form.elements.essay.value,p.essay.model);
});
