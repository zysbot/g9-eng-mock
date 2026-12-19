import unittest
from run import retrieve, validate_question

class PilotTests(unittest.TestCase):
    def test_valid_and_invalid(self):
        row = dict(question="Choose", options=["a","b","c","d"], answer="a", explanation="Reason")
        self.assertEqual(validate_question(row), [])
        self.assertTrue(validate_question({**row, "answer":"x"}))
        self.assertTrue(validate_question({**row, "options":["a","a","c","d"]}))
        self.assertTrue(validate_question({**row, "explanation":None}))

    def test_retrieval(self):
        docs = [{"source":"a","text":"relative clause grammar"},
                {"source":"b","text":"weather forecast"}]
        self.assertEqual(retrieve("relative clause", docs)[0]["source"], "a")
        self.assertEqual(retrieve("", docs), [])
        self.assertEqual(retrieve("unknown", docs), [])

if __name__ == "__main__":
    unittest.main()
