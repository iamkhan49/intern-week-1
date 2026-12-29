"""Build an in-memory SQLite database from ../sql and run every query.

Usage: python3 day-08/database/run_queries.py
No database file is left behind; this is a repeatable demo/test.
"""
from pathlib import Path
import sqlite3

SQL_DIR = Path(__file__).resolve().parent.parent / "sql"


def statements(text):
    """Yield (title, sql) pairs, taking the title from the preceding -- comment."""
    title, buffer = "Query", ""
    for line in text.splitlines():
        if line.strip().startswith("-- Q"):
            title = line.strip().lstrip("- ").strip()
        buffer += line + "\n"
        if sqlite3.complete_statement(buffer):
            if buffer.strip().strip(";").strip():
                yield title, buffer
            buffer = ""


def main():
    conn = sqlite3.connect(":memory:")
    conn.execute("PRAGMA foreign_keys = ON")
    conn.executescript((SQL_DIR / "schema.sql").read_text())
    conn.executescript((SQL_DIR / "seed.sql").read_text())
    # Prove referential integrity of the seed data.
    violations = conn.execute("PRAGMA foreign_key_check").fetchall()
    assert not violations, f"Foreign-key violations: {violations}"
    counts = {
        t: conn.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0]
        for t in ("departments", "users", "employees", "facilities", "inspections", "complaints")
    }
    print("Seeded rows:", counts)
    for title, sql in statements((SQL_DIR / "queries.sql").read_text()):
        cursor = conn.execute(sql)
        print(f"\n{title}")
        print(" | ".join(col[0] for col in cursor.description))
        for row in cursor.fetchall():
            print(" | ".join(str(value) for value in row))
    print("\nAll queries ran successfully.")


if __name__ == "__main__":
    main()
