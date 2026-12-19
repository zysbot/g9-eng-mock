#!/usr/bin/env python3
"""Validate the local evaluation schema, trace, source snapshot and answer-key comparisons.
Requires jsonschema (python -m pip install jsonschema). Zero model API calls.
"""
import json
import sys
from collections import Counter
from pathlib import Path
from jsonschema import Draft202012Validator

root = Path(__file__).resolve().parents[1]
report = root / "evals/senior-pilot"
generated = Path(sys.argv[1]) if len(sys.argv) > 1 else report / "generated"

def read(folder, name):
    return json.loads((folder / (name + ".json")).read_text(encoding="utf-8"))

def require(ok, message):
    if not ok:
        raise ValueError(message)

schema = read(report, "assessment.schema")
assessment = read(report, "assessment")
Draft202012Validator.check_schema(schema)
Draft202012Validator(schema).validate(assessment)
blind, keys, preflight = [read(generated, n) for n in ("blind", "key", "preflight")]
recorded = read(report, "preflight")
require(preflight == recorded, "Source snapshot, structure, or sampling changed: re-review needed")
require(not preflight["structuralErrors"], "Structural errors in original items")
require(assessment["seed"] == preflight["seed"], "Seed mismatch")
items = assessment["items"]
trace = read(report, "blind-review")
ids = preflight["sampleIds"]
for seq in (blind, keys, items, trace):
    require([i["id"] for i in seq] == ids, "Sample membership/order mismatch")
require(len(ids)==len(set(ids))==preflight["sampleCount"], "Duplicate/missing IDs")
for item, q, k, t in zip(items, blind, keys, trace):
    id = item["id"]
    for key in ("book", "kind", "tag"):
        require(item[key] == k[key], f"{id}: {key} mismatch")
    require(item["storedAnswer"] == k["answer"], f"{id}: original key mismatch")
    require(type(t["chosen"]) is int and 0 <= t["chosen"] < len(q["options"]), f"{id}: invalid option index")
    require(all(type(i) is int and 0 <= i < len(q["options"]) and i != t["chosen"] for i in t["alternatives"]), f"{id}: invalid alternate index")
    require(item["selectedAnswer"] == q["options"][t["chosen"]], f"{id}: chosen option mismatch")
    require(item["alternatives"] == [q["options"][i] for i in t["alternatives"]], f"{id}: alternate answer mismatch")
    require(item["answerReason"] == t["reason"], f"{id}: trace reason mismatch")
    require(item["keyMatch"] == (item["selectedAnswer"] == item["storedAnswer"]), f"{id}: keyMatch mismatch")
    require(item["scopeTag"] == "pass", f"{id}: internal tag check mismatch")
    require(item["externalCurriculumScope"] == "unverified", f"{id}: external scope not checked")
    require((item["uniqueAnswer"] == "pass") == (not item["alternatives"]), f"{id}: inconsistent uniqueness result")
    require(bool(item["issue"]) == bool(item["suggestedRevision"]) == (item["severity"] != "none"), f"{id}: missing or inconsistent evidence and repair")

print(json.dumps({
    "bankCount": preflight["total"],
    "formatErrors": len(preflight["structuralErrors"]),
    "sampleCount": len(items),
    "answerKeyMatches": sum(i["keyMatch"] for i in items),
    "uniqueAnswer": dict(Counter(i["uniqueAnswer"] for i in items)),
    "explanation": dict(Counter(i["explanation"] for i in items)),
    "severity": dict(Counter(i["severity"] for i in items)),
    "externalCurriculumScope": dict(Counter(i["externalCurriculumScope"] for i in items)),
}, ensure_ascii=False, indent=2))
