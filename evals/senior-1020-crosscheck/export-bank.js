'use strict';
const path = require('node:path');
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '../..');
const shared = require(path.join(root, 'content/senior-shared.json'));
const rows = [];
for (let book=1; book<=5; book++) {
  const data=require(path.join(root, 'content', 's'+book+'.js'));
  for(const kind of ['phrase','grammar','cloze','structure','reading','wordfill','sentencebank']) {
    const grouped=['wordfill','sentencebank'].includes(kind);
    const single=['phrase','grammar'].includes(kind);
    const groups=single?(data[kind]||[]).map(x=>({items:[x]})):((grouped?shared[book]:data)[kind]||[]);
    groups.forEach((g,gi)=>g.items.forEach((q,i)=>{
      const options=grouped?[...g.items.map(x=>x.answer),...(g.distractors||[])]:q.opts;
      rows.push({id:'s'+book+'-'+kind+'-'+gi+(single?'':'-'+i),book,kind,
        question:q.q||'Blank '+(i+1),passage:g.passage||null,options,
        answer:grouped?q.answer:options?.[q.ans],explanation:q.why,tag:q.tag});
    }));
  }
}
process.stdout.write(JSON.stringify(rows));

