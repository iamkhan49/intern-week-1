"""Analyse a sales CSV file using only the Python standard library.

Reports: row count, missing values per column, duplicate rows, and for the
numeric columns (quantity, unit_price, total) the average / minimum /
maximum, plus per-category statistics.

Run from the repository root:
    python3 day-02/csv-analysis/analyze_csv.py
It reads sales.csv next to this script, prints the report and also saves it
to analysis_report.txt in the same folder.
"""

import csv
import statistics
from collections import Counter, defaultdict
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_CSV = BASE_DIR / "sales.csv"
REPORT_FILE = BASE_DIR / "analysis_report.txt"
NUMERIC_COLUMNS = ["quantity", "unit_price", "total"]


def load_rows(path):
    with open(path, newline="", encoding="utf-8") as file:
        return list(csv.DictReader(file))


def numeric_values(rows, column):
    """Return the parseable numbers in `column`; blanks/text are skipped."""
    values = []
    for row in rows:
        try:
            values.append(float(row[column]))
        except (TypeError, ValueError):
            continue
    return values


def analyse(rows):
    """Return a dict with every statistic the report needs."""
    columns = list(rows[0].keys()) if rows else []
    missing = {
        column: sum(1 for row in rows if row[column] is None or row[column].strip() == "")
        for column in columns
    }
    row_tuples = [tuple(row[column] for column in columns) for row in rows]
    duplicate_count = len(row_tuples) - len(set(row_tuples))

    numeric_stats = {}
    for column in NUMERIC_COLUMNS:
        values = numeric_values(rows, column)
        if values:
            numeric_stats[column] = {
                "count": len(values),
                "average": round(statistics.mean(values), 2),
                "minimum": min(values),
                "maximum": max(values),
                "total": round(sum(values), 2),
            }

    category_totals = defaultdict(list)
    for row in rows:
        try:
            category_totals[row["category"]].append(float(row["total"]))
        except (TypeError, ValueError):
            continue
    category_stats = {
        category: {
            "orders": len(totals),
            "revenue": round(sum(totals), 2),
            "average_order": round(statistics.mean(totals), 2),
        }
        for category, totals in sorted(category_totals.items())
    }

    return {
        "row_count": len(rows),
        "columns": columns,
        "missing": missing,
        "duplicate_rows": duplicate_count,
        "numeric_stats": numeric_stats,
        "category_stats": category_stats,
        "orders_per_category": dict(Counter(row["category"] for row in rows)),
    }


def format_report(result):
    lines = [
        "CSV Analysis Report",
        "===================",
        f"Total rows: {result['row_count']}",
        f"Columns: {', '.join(result['columns'])}",
        f"Duplicate rows: {result['duplicate_rows']}",
        "",
        "Missing values per column:",
    ]
    for column, count in result["missing"].items():
        lines.append(f"  {column}: {count}")
    lines.append("")
    lines.append("Numeric columns (average / minimum / maximum / total):")
    for column, stats in result["numeric_stats"].items():
        lines.append(
            f"  {column}: average={stats['average']}, minimum={stats['minimum']}, "
            f"maximum={stats['maximum']}, total={stats['total']} "
            f"(from {stats['count']} values)"
        )
    lines.append("")
    lines.append("Category statistics:")
    for category, stats in result["category_stats"].items():
        lines.append(
            f"  {category}: orders={stats['orders']}, revenue={stats['revenue']}, "
            f"average_order={stats['average_order']}"
        )
    return "\n".join(lines) + "\n"


def main():
    rows = load_rows(DEFAULT_CSV)
    report = format_report(analyse(rows))
    print(report, end="")
    REPORT_FILE.write_text(report, encoding="utf-8")
    print(f"Report saved to {REPORT_FILE.name}")


if __name__ == "__main__":
    main()
