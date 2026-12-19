import unittest
from deep_audit import duplicate_search, groups, load_rows, audit, recheck_findings

class ExtendedAuditTests(unittest.TestCase):
    def test_identical_stems(self):
        rows=[{"id":"a","question":"Choose the right word","passage":None},
              {"id":"b","question":"Choose the right word","passage":None}]
        results=duplicate_search(rows,groups(rows))
        self.assertEqual(results["exact"],[["a","b"]])
        self.assertEqual(results["candidates"][0]["score"],1.0)

    def test_current_bank_shape(self):
        rows=load_rows()
        result=audit(rows)
        self.assertEqual(result["total"],len(rows))
        self.assertEqual(result["structuralErrors"],[])
        self.assertEqual(len(result["counts"]),5)

    def test_edited_option_requires_rereview(self):
        rows=load_rows()
        for r in rows:
            if r["id"]=="s2-phrase-9":
                r["options"]=[x for x in r["options"] if x!="So"]
        finding=recheck_findings(rows)[0]
        self.assertEqual(finding["status"],"changed or absent; needs rereview")

if __name__=="__main__":
    unittest.main()
