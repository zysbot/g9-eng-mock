#!/usr/bin/env node
'use strict';
// Offline, deterministic sampling and structural validation. No network or model API.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');
const seed = process.argv[2] || 'senior-pilot-2026-12-19';
const out = path.resolve(process.argv[3] || path.join(ROOT, 'evals', 'senior-pilot', 'generated'));
const kinds = ['phrase','grammar','cloze','structure','reading','wordfill','sentencebank'];
const plan = [
  ['phrase','grammar','cloze','reading'],
  ['phrase','grammar','wordfill','sentencebank'],
  ['phrase','cloze','reading','wordfill'],
  ['grammar','structure','sentencebank','reading'],
  ['phrase','grammar','cloze','reading'],
];
const shared = JSON.parse(fs.readFileSync(path.join(ROOT,'content/senior-shared.json'),'utf8'));
const scope = JSON.parse(fs.readFileSync(path.join(ROOT,'tools/tag-scope-senior.json'),'utf8')).scope;
const hash = x => crypto.createHash('sha256').update(x).digest('hex');
const rank = (a,b) => a.localeCompare(b);
const order = (arr, key) => arr.slice().sort((a,b)=>rank(hash(seed+'|'+key+'|'+a),hash(seed+'|'+key+'|'+b)));
const errors = [], all = [], digests = {};
for (let v=1;v<=5;v++) {
  const file = `content/s${v}.js`;
  const source = fs.readFileSync(path.join(ROOT,file),'utf8');
  digests[file] = hash(source);
  const context = {module:{exports:{}}};
  vm.runInNewContext(source, context, {timeout:1000, contextCodeGeneration:{strings:false,wasm:false}});
  const data = context.module.exports;
  for (const kind of kinds) {
    const isShared = kind === 'wordfill' || kind === 'sentencebank';
    const single = kind === 'phrase' || kind === 'grammar';
    const prefix = kind === 'sentencebank' ? 'b' : kind[0];
    const groups = single ? (data[kind]||[]).map(it=>({items:[it]})) : ((isShared?shared[v]:data)[kind]||[]);
    for (const [gi,g] of groups.entries()) {
      const groupId = `s${v}-${prefix}${gi}`;
      const groupOptions = isShared ? [...g.items.map(x=>x.answer), ...(g.distractors||[])] : null;
      const expected = isShared ? (kind==='wordfill'?10:5) : 4;
      if (!single && kind!=='reading') {
        const blanks = g.passage?.match(/__\d+__/g)||[];
        const want = g.items.map((_,i)=>`__${i+1}__`);
        if (JSON.stringify(blanks)!==JSON.stringify(want)) errors.push([groupId,'blank sequence']);
      }
      if (isShared && (groupOptions.length!==expected || new Set(groupOptions.map(s=>s.trim().toLowerCase())).size!==expected || g.items.length!==(kind==='wordfill'?10:4))) errors.push([groupId,'shared options/group shape']);
      for (const [i,item] of g.items.entries()) {
        const id = single ? groupId : `${groupId}-${i}`;
        const opts = isShared ? groupOptions : item.opts;
        const answer = isShared ? item.answer : opts?.[item.ans];
        if (!Array.isArray(opts) || opts.length!==expected || opts.some(o=>typeof o!=='string'||!o.trim()) || new Set(opts.map(s=>s.trim().toLowerCase())).size!==opts.length || typeof answer!=='string'||!opts.includes(answer) || (!isShared&&!Number.isInteger(item.ans))) errors.push([id,'options/answer']);
        if (single && (!item.q || !item.q.includes('___')) || kind==='reading'&&!item.q) errors.push([id,'question missing']);
        if (typeof item.why!=='string'||item.why.trim().length<10) errors.push([id,'explanation missing']);
        if (!(scope[`s${v}`]||[]).includes(item.tag)) errors.push([id,'tag outside project allowlist']);
        all.push({id,v,kind,groupId,i,question:item.q||`Blank ${i+1}`,passage:g.passage||null,title:g.title||null,gloss:g.gloss||null,options:opts,answer,why:item.why,tag:item.tag,source:isShared?'content/senior-shared.json':file,groupItems:!single?g.items.map((q,slot)=>({slot:slot+1,question:q.q||`Blank ${slot+1}`,options:isShared?groupOptions:q.opts,answer:isShared?q.answer:q.opts?.[q.ans]})):null});
      }
    }
  }
}
for (const file of ['content/senior-shared.json','tools/tag-scope-senior.json']) digests[file]=hash(fs.readFileSync(path.join(ROOT,file),'utf8'));
if(new Set(all.map(q=>q.id)).size!==all.length)errors.push(['bank','duplicate ID']);
const selected = plan.flatMap((types,idx)=>types.map(kind=>{
  const pool = all.filter(q=>q.v===idx+1&&q.kind===kind);
  const chosen=order(pool.map(q=>q.id),`sample:${idx+1}:${kind}`)[0];
  if(!chosen)throw Error(`Empty pool: ${idx+1} ${kind}`);
  return pool.find(q=>q.id===chosen);
}));
function shuffled(q, options, slot) { return order(options,`option:${q.groupId}:${slot}`); }
const blind = selected.map(q=>({id:q.id,book:q.v,kind:q.kind,question:q.question,title:q.title,passage:q.passage,gloss:q.gloss,options:shuffled(q,q.options,(['wordfill','sentencebank'].includes(q.kind)?'shared':q.i)),groupItems:q.groupItems?.map(g=>({slot:g.slot,question:g.question,options:shuffled(q,g.options,['wordfill','sentencebank'].includes(q.kind)?'shared':g.slot-1)}))||null}));
const keys = selected.map(({id,v,kind,source,answer,why,tag})=>({id,book:v,kind,source,answer,why,tag}));
const summary={seed,total:all.length,sampleCount:selected.length,kindCounts:Object.fromEntries(kinds.map(k=>[k,all.filter(q=>q.kind===k).length])),sampleIds:selected.map(q=>q.id),sourceSha256:digests,structuralErrors:errors};
fs.mkdirSync(out,{recursive:true});for(const [name,data] of [['blind.json',blind],['key.json',keys],['preflight.json',summary]])fs.writeFileSync(path.join(out,name),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({total:all.length,sampled:selected.length,structuralErrors:errors.length,sampleIds:summary.sampleIds},null,2));
if(errors.length)process.exitCode=1;
