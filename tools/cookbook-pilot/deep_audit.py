"""Offline deeper audit: schema, shared-group invariants, exam capacity,
near-duplicate search, and recheck of specific previously reviewed defects.
Semantic findings still require human or model review.
"""
import argparse
from collections import Counter, defaultdict
import hashlib
import itertools
import json
import math
import re
import subprocess
from pathlib import Path
import numpy as np
from run import ROOT, validate_question, load_similarity, retrieve

QUOTAS = {"phrase":10, "cloze":10, "wordfill":10, "sentencebank":4, "reading":12}
SIZES = {"cloze":5, "wordfill":10, "sentencebank":4, "reading":4}
HERE = Path(__file__).resolve().parent

def words(s):
    return re.findall(r"[a-z]+(?:'[a-z]+)?", s.lower())

def canonical(s):
    return " ".join(words(s))

def load_rows():
    return json.loads(subprocess.check_output(["node", str(HERE/"export-bank.js")], cwd=ROOT))

def groups(rows):
    result = defaultdict(list)
    for row in rows:
        if row["passage"]:
            result[row["id"].rsplit("-",1)[0]].append(row)
    return result

def duplicate_search(rows, grouped, threshold=.60):
    docs = [{"id":r["id"],"text":canonical(r["question"])} for r in rows if not r["passage"]]
    docs += [{"id":key,"text":canonical(rs[0]["passage"])} for key,rs in grouped.items()]
    docs = [d for d in docs if d["text"]]
    exact = defaultdict(list)
    for d in docs:
        exact[d["text"]].append(d["id"])
    exact = [v for v in exact.values() if len(v)>1]
    # TF-IDF from the corpus, then official Cookbook cosine_similarity.
    counts = [Counter(words(d["text"])) for d in docs]
    df = Counter(t for c in counts for t in c)
    terms = sorted(df)
    ix = {t:i for i,t in enumerate(terms)}
    weights = {t:math.log((1+len(docs))/(1+df[t]))+1 for t in terms}
    mat = np.zeros((len(docs),len(terms)))
    for i,c in enumerate(counts):
        for t,n in c.items(): mat[i,ix[t]]=(1+math.log(n))*weights[t]
    sim = load_similarity()
    result = []
    for i,j in itertools.combinations(range(len(docs)),2):
        # Avoid comparing individual questions to whole passages.
        if (docs[i]["id"] in grouped)!=(docs[j]["id"] in grouped):continue
        score=float(sim(mat[i],mat[j]))
        if score>=threshold:
            result.append({"ids":[docs[i]["id"],docs[j]["id"]],"score":round(score,4)})
    return {"documentCount":len(docs),"threshold":threshold,"exact":exact,
            "candidates":sorted(result,key=lambda x:-x["score"])}

def recheck_findings(rows):
    index={r["id"]:r for r in rows}
    source_cards=json.loads((HERE/"reference-cards.json").read_text())
    records=json.loads((HERE/"review-findings.json").read_text())
    out=[]
    for item in records:
        matched=[]
        for e in item["items"]:
            r=index.get(e["id"])
            if r and r["answer"]==e["answer"] and e["alternative"] in r["options"] and e["context"] in (r["passage"] or r["question"]):
                matched.append(e["id"])
        # Do not claim that an edited question is fixed without rereview.
        status = "reviewed context and choice pair still present" if len(matched)==len(item["items"]) else "changed or absent; needs rereview"
        evidence=retrieve(item["query"],source_cards) if item["query"] else []
        out.append({**item,"status":status,"matchedIds":matched,
                    "retrievedReferences":[{"source":x["source"],"score":x["score"]} for x in evidence]})
    return out

def audit(rows):
    grouped=groups(rows)
    errors=[{"id":r["id"],"errors":e} for r in rows if (e:=validate_question(r))]
    for key,rs in grouped.items():
        kind=rs[0]["kind"]
        if kind in SIZES and len(rs)!=SIZES[kind]:
            errors.append({"id":key,"errors":["題組長度不符合本專案整組份量"]})
        if kind!="reading":
            slots=re.findall(r"__(\d+)__",rs[0]["passage"])
            if slots!=[str(i+1) for i in range(len(rs))]:
                errors.append({"id":key,"errors":["題組空格不連續"]})
        if kind in ("wordfill","sentencebank"):
            if len({r["answer"] for r in rs})!=len(rs) or any(r["options"]!=rs[0]["options"] for r in rs):
                errors.append({"id":key,"errors":["共用選項或答案配置有異常"]})
    if len({r["id"] for r in rows})!=len(rows):errors.append({"id":"bank","errors":["重複ID"]})
    count=[]
    for b in range(1,6):
        c=Counter(r["kind"] for r in rows if r["book"]==b)
        count.append({"book":b,"total":sum(c.values()),"counts":dict(c),
                      "fresh46ItemCapacity":min(c[k]//n for k,n in QUOTAS.items())})
    return {"total":len(rows),"counts":count,"structuralErrors":errors,
            "duplicates":duplicate_search(rows,grouped),"reviewedFindings":recheck_findings(rows),
            "limitations":["容量採單冊、各題型整組且全為新題之假設，非瀏覽器回合測試",
                "相似度候選不等於重複題判定",
                "已審閱紀錄只涵蓋具體問題；未審查題不能標為語意正確",
                "無模型 API，非 OpenAI Evals 雲端服務或完整 RAG"]}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--out",type=Path)
    args=p.parse_args()
    result=audit(load_rows())
    result["sourceSha256"]={str(f.relative_to(ROOT)):hashlib.sha256(f.read_bytes()).hexdigest()
        for f in [*(ROOT/"content").glob("s[1-5].js"),ROOT/"content/senior-shared.json"]}
    output=json.dumps(result,ensure_ascii=False,indent=2)+"\n"
    if args.out: args.out.write_text(output,encoding="utf-8")
    print(json.dumps({k:result[k] for k in ("total","counts","structuralErrors","duplicates")},ensure_ascii=False,indent=2))
    print("Reviewed findings:",Counter((f["severity"],f["status"]) for f in result["reviewedFindings"]))
    return bool(result["structuralErrors"])
if __name__=="__main__":
    raise SystemExit(main())
