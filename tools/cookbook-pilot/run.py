"""Offline integration of OpenAI Cookbook schema and cosine similarity examples."""
import argparse
import importlib.util
import json
import re
import subprocess
from collections import Counter
from pathlib import Path

import numpy as np
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[2]
VENDOR = ROOT / "vendor/openai"

def load_similarity():
    spec = importlib.util.spec_from_file_location("cookbook_cosine", VENDOR / "cosine_similarity.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.cosine_similarity

def question_schema():
    # Adapt the official notebook's strict JSON schema example to exam questions.
    template = json.loads((VENDOR / "schema-example.json").read_text())
    template["properties"] = {
        "question": {"type": "string"},
        "options": {"type": "array", "items": {"type": "string"}},
        "answer": {"type": "string"},
        "explanation": {"type": "string"},
    }
    template["required"] = list(template["properties"])
    return template

def validate_question(row):
    value = {k: row.get(k) for k in question_schema()["required"]}
    errors = [e.message for e in Draft202012Validator(question_schema()).iter_errors(value)]
    opts = value["options"]
    if isinstance(opts, list) and all(isinstance(x,str) for x in opts):
        if len(opts) < 4 or len(set(x.strip().lower() for x in opts)) != len(opts):
            errors.append("選項不足或重複")
        if value["answer"] not in opts:
            errors.append("答案不在選項內")
    return errors

def retrieve(query, passages, top_k=3):
    # Local term-count vectors with the Cookbook's unchanged cosine function.
    tokens = lambda s: re.findall(r"[a-z]+|[\u4e00-\u9fff]", s.lower())
    counts = [Counter(tokens(x["text"])) for x in passages]
    q = Counter(tokens(query))
    vocab = sorted(set(q).union(*(set(c) for c in counts)))
    if not vocab:
        return []
    vector = lambda c: np.array([c[t] for t in vocab], dtype=float)
    qv = vector(q)
    if not np.linalg.norm(qv):
        return []
    cosine = load_similarity()
    results = []
    for passage, count in zip(passages, counts):
        v = vector(count)
        if np.linalg.norm(v):
            score = float(cosine(qv, v))
            if score > 0:
                results.append({**passage, "score": round(score, 6)})
    return sorted(results, key=lambda x: (-x["score"], x["source"]))[:top_k]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--query", default="英文 文法 關係代名詞")
    args = parser.parse_args()
    rows = json.loads(subprocess.check_output(["node", str(Path(__file__).with_name("export-bank.js"))], cwd=ROOT))
    errors = [{"id": r["id"], "errors": e} for r in rows if (e := validate_question(r))]
    passages = []
    for f in sorted((ROOT / "docs").glob("senior-*.md")):
        for i, part in enumerate(f.read_text(encoding="utf-8").split("\n\n")):
            if part.strip():
                passages.append({"source": f"{f.relative_to(ROOT)}#{i}", "text": part[:1600]})
    matches = retrieve(args.query, passages)
    print(json.dumps({"bankCount": len(rows), "schemaErrors": errors,
      "retrievalQuery": args.query, "retrieval": matches,
      "scope": "本機文件詞頻搜尋，未核實官方課綱，未呼叫模型 API"}, ensure_ascii=False, indent=2))
    return bool(errors)

if __name__ == "__main__":
    raise SystemExit(main())
