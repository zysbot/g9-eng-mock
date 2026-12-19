"""Auditable offline assessment. Run from this directory; no API or private info.
The blind choices are from a separate read, not generated from the answer key.
Reference retrieval is exact-pattern matching on locally retrieved source cards, not semantic certification.
"""
import csv, hashlib, json, re, subprocess
from collections import Counter, defaultdict
from pathlib import Path
from jsonschema import Draft202012Validator
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1] if HERE.parent.name=='evals' else HERE.parent
EXPECTED=json.loads((HERE/'previous-rerun.json').read_text())['sourceSha256']
CHANGED=[p for p,d in EXPECTED.items() if not (ROOT/p).exists() or hashlib.sha256((ROOT/p).read_bytes()).hexdigest()!=d]
if CHANGED:
 raise SystemExit('Source revision changed; do not apply old blind review. Re-audit: '+', '.join(CHANGED))
ROWS=json.loads(subprocess.check_output(['node',str(HERE/'export-bank.js'), str(ROOT)]))
# Export script resolves two directories up, override for offline staging from supplied rows.
SCHEMA={"type":"object","required":["id","book","kind","question","passage","options","answer","explanation","tag"],"additionalProperties":False,"properties":{
"id":{"type":"string","pattern":"^s[1-5]-(phrase|grammar|cloze|structure|reading|wordfill|sentencebank)-[0-9]+(-[0-9]+)?$"},
"book":{"type":"integer","minimum":1,"maximum":5},
"kind":{"enum":["phrase","grammar","cloze","structure","reading","wordfill","sentencebank"]},
"question":{"type":"string","minLength":1},"passage":{"type":["string","null"]},"options":{"type":"array","minItems":4,"uniqueItems":True,"items":{"type":"string","minLength":1}},"answer":{"type":"string","minLength":1},"explanation":{"type":"string","minLength":1},"tag":{"type":"string","minLength":1}}}
V=Draft202012Validator(SCHEMA)
REF=json.loads((HERE/'references.json').read_text())
FIND=json.loads((HERE/'findings.json').read_text())
flags=defaultdict(list)
for x in FIND: flags[x['id']].append(x['severity'])
scope=json.loads((ROOT/'tools/tag-scope-senior.json').read_text())['scope']
groups=defaultdict(list)
blind={}
# Saved answers are shuffled differently from website; reconstruction from deterministic seed is
# in blind-order.json. Never grade the shuffled letters directly against website letters.
order=json.loads((HERE/'blind-order.json').read_text())
for b in range(1,6):
 for l in (HERE/f'answers-{b}.tsv').read_text().splitlines():
  g,*a=l.split()
  for i,c in enumerate(a):
   id=f'{g}-{i}'; blind[id]=order[id][ord(c)-65]
def get_words(s):return re.findall(r"[A-Za-z]+(?:['’-][A-Za-z]+)*",s.lower())
def candidate_text(r):
 stem=r['question']
 if r['passage'] and r['kind'] in ['wordfill','cloze','structure','sentencebank']:
  idx=int(r['id'].rsplit('-',1)[1])+1
  p=r['passage']; marker=f'__{idx}__'
  if marker in p:
   pos=p.index(marker);stem=p[max(0,pos-65):pos+len(marker)+65]
   return r['tag']+' '+ ' | '.join(stem.replace(marker,o) for o in r['options'])
 if '___' in stem:
  return r['tag']+' '+ ' | '.join(stem.replace('___',o) for o in r['options'])
 return r['tag']+' '+stem+' '+' '.join(r['options'])
for r in ROWS:
 if r['passage']:groups[r['id'].rsplit('-',1)[0]].append(r)
length={}
for gid,rs in groups.items():
 p=rs[0]['passage']
 if rs[0]['kind']!='reading':
  for i,r in enumerate(rs,1):p=p.replace(f'__{i}__',r['answer'])
 length[gid]=len(get_words(p))
records=[]
for r in ROWS:
 id=r['id']; err=[e.message for e in V.iter_errors(r)]
 if r['answer'] not in r['options']:err.append('answer-outside-options')
 if len({o.strip().casefold() for o in r['options']})!=len(r['options']):err.append('normalized-duplicate-options')
 if not re.search(r'[\u4e00-\u9fff]',r['explanation']):err.append('no-Chinese-explanation')
 if r['tag'] not in scope['s'+str(r['book'])]:err.append('tag-not-in-project-scope')
 query=candidate_text(r)
 hits=[c['id'] for c in REF if c.get('pattern') and re.search(c['pattern'],query,re.I) and r['kind'] in ('phrase','grammar','cloze','wordfill')]
 group=id.rsplit('-',1)[0] if r['passage'] else None
 result=('match' if blind[id]==r['answer'] else 'mismatch') if id in blind else 'other-audit-aggregate-only'
 records.append(dict(id=id,book=r['book'],kind=r['kind'],schema='pass' if not err else ';'.join(err),explanation_chinese='yes' if re.search(r'[\u4e00-\u9fff]',r['explanation']) else 'no',explanation_chars=len(r['explanation']),blind=result,review_flags=';'.join(flags[id]),passage_words=length.get(group,''),internal_passage_ref=group or '',exam_reference='ceec115;ceec-scope;ceec-wordlist',lexical_reference_candidates=';'.join(hits) if hits else '',specific_evidence_status='candidate-needs-review' if hits else 'no-specific-external-hit',textbook_alignment='project-tag-only—not externally verified'))
with (HERE/'assessment.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.DictWriter(f,fieldnames=list(records[0]));w.writeheader();w.writerows(records)
short=[dict(id=g,words=n,formal=groups[g][0]['kind']!='structure') for g,n in length.items() if not 180<=n<=400]
counts=Counter(x['blind'] for x in records)
summary={"total":len(records),"blind":dict(counts),"schemaFailures":[x['id'] for x in records if x['schema']!='pass'],"specificReferenceCandidateItems":sum(bool(x['lexical_reference_candidates']) for x in records),"passageEvidenceItems":sum(bool(x['internal_passage_ref']) for x in records),"shortPassages":short,"findingsBySeverity":dict(Counter(x['severity'] for x in FIND)),"findingRecords":len(FIND),"flaggedDistinctIds":sum(bool(v) for v in flags.values()),"shortExplanations":[x['id'] for x in records if x['explanation_chars']<20],"sourceSha256":{str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted([*(ROOT/'content').glob('s[1-5].js'),ROOT/'content/senior-shared.json'])},"limitations":["Blind re-answer 570; other branch reviewed 450 in aggregate, not independent item-level proof","Source candidates do not prove option validity","No direct textbook coverage, empirical P/D, or full CEEC wordlist index","No production files changed"]}
(HERE/'summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(summary,ensure_ascii=False,indent=2))
