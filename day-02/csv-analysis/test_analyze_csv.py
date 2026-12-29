"""Unit tests for analyze_csv.py."""

import unittest
from pathlib import Path

from analyze_csv import analyse, load_rows

SALES_CSV = Path(__file__).resolve().parent / "sales.csv"


class TestAnalyseCsv(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.result = analyse(load_rows(SALES_CSV))

    def test_row_count_and_duplicates(self):
        self.assertEqual(self.result["row_count"], 13)
        self.assertEqual(self.result["duplicate_rows"], 1)

    def test_missing_values(self):
        self.assertEqual(self.result["missing"]["quantity"], 1)
        self.assertEqual(self.result["missing"]["total"], 1)
        self.assertEqual(self.result["missing"]["product"], 0)

    def test_numeric_stats(self):
        total = self.result["numeric_stats"]["total"]
        self.assertEqual(total["minimum"], 120)
        self.assertEqual(total["maximum"], 3000)
        self.assertEqual(total["count"], 12)

    def test_category_stats(self):
        electronics = self.result["category_stats"]["Electronics"]
        self.assertEqual(electronics["orders"], 4)
        self.assertEqual(electronics["revenue"], 8400)


if __name__ == "__main__":
    unittest.main()
