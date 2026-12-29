# Day 2 — Python: Exercises, OOP Management System, CSV Analysis

## Project Overview

Day 2 is pure Python (standard library only). It has three parts:

1. `python-exercises/` — small tested functions (primes, Fibonacci, palindrome check, word frequency, FizzBuzz, de-duplication, second largest).
2. `management-system/` — a library (book) management system built with object-oriented programming: Add, Update, Delete, Search, Filter, Sort and Statistics, with JSON and CSV storage and custom exception handling.
3. `csv-analysis/` — a script that analyses a sales CSV and reports row count, missing values, duplicate rows, averages/minimum/maximum for numeric columns, and per-category statistics.

## Problem Statement

Learn core Python well enough to build a small but complete application: model data with classes, handle errors properly instead of crashing, store data in files, and extract useful numbers from a CSV file.

## Features

- **Exercises:** 7 pure functions, each covered by unit tests.
- **Management system:** `Book` dataclass + `Library` class with add/update/delete/get, keyword search across title/author/category, filtering (category, price range, in-stock), sorting (title/author/category/price/stock/year), statistics (total books/stock/value, average price, counts per category, out-of-stock count, most expensive book), JSON + CSV save/load, and a CLI (`demo`, `list`, `search`, `stats`, `add`).
- **Error handling:** custom exceptions `DuplicateBookError`, `BookNotFoundError` and `ValidationError` (empty title/author/category, negative price/stock, invalid year, unknown update/sort field). A failed update changes nothing because the new data is validated before it replaces the old record.
- **CSV analysis:** count, missing values per column, duplicate-row count, average/min/max/total for `quantity`, `unit_price`, `total`, and orders/revenue/average-order per category. The sample `sales.csv` intentionally contains 1 duplicate row and 1 row with missing quantity/total so those reports are visible. Example result: 13 rows, 1 duplicate, Electronics revenue 8400.0 from 4 orders.

## Technology Stack

- Python 3.12 (standard library only: `dataclasses`, `csv`, `json`, `argparse`, `statistics`, `unittest`)
- No external packages, no database server, no web framework

## Architecture

```
day-02/
├── python-exercises/
│   ├── exercises.py        # pure functions + demo when run directly
│   └── test_exercises.py   # unittest tests
├── management-system/
│   ├── library.py          # Book + Library classes, exceptions, JSON/CSV storage
│   ├── main.py             # CLI / demo entry point
│   ├── test_library.py     # unittest tests
│   ├── sample_data.json    # sample books (used by the CLI)
│   └── sample_data.csv     # same sample books in CSV form
└── csv-analysis/
    ├── analyze_csv.py      # load -> analyse -> format report
    ├── sales.csv           # sample data (with 1 duplicate, 1 incomplete row)
    ├── test_analyze_csv.py # unittest tests
    └── analysis_report.txt # generated report
```

Data flows one way: file (JSON/CSV) → objects/dicts in memory → operations → printed output or saved file. Scripts locate their data files relative to their own location (`Path(__file__).parent`), so they work from the repository root.

## Database Design

Not applicable — there is no database. Storage is file-based. A book record has fields: `book_id` (unique positive integer, acts like a primary key), `title`, `author`, `category`, `price`, `stock`, `year`. The same schema is used in both `sample_data.json` and `sample_data.csv`. A sales row has: `order_id`, `date`, `product`, `category`, `quantity`, `unit_price`, `total`.

## API Documentation

Not applicable — there is no HTTP API. The public Python API of the management system is:

| Method | Purpose | Raises |
| --- | --- | --- |
| `Library.add_book(book)` | Add a `Book` | `DuplicateBookError`, `ValidationError` |
| `Library.update_book(book_id, **changes)` | Update allowed fields | `BookNotFoundError`, `ValidationError` |
| `Library.delete_book(book_id)` | Remove and return the book | `BookNotFoundError` |
| `Library.get_book(book_id)` / `list_books()` | Fetch one / all books | `BookNotFoundError` |
| `Library.search(keyword)` | Search title/author/category | — |
| `Library.filter_books(category, min_price, max_price, in_stock)` | Filter books | — |
| `Library.sort_books(key, reverse)` | Sort books | `ValidationError` for a bad key |
| `Library.statistics()` | Summary statistics dict | — |
| `save_json/load_json`, `save_csv/load_csv` | File storage | `LibraryError` subclasses on bad data |

CLI: `python3 day-02/management-system/main.py [demo|list|search <keyword>|stats|add <id> <title> <author> <category> <price> <stock> <year>]`

## Installation

Only Python 3 is needed; there is nothing to install.

```bash
python3 --version
```

## Environment Variables

None. No secrets or configuration are used.

## How to Run

From the repository root:

```bash
python3 day-02/python-exercises/exercises.py
python3 day-02/management-system/main.py demo
python3 day-02/management-system/main.py search python
python3 day-02/csv-analysis/analyze_csv.py

# Tests (18 tests total, all passing)
python3 -m unittest discover -s day-02/python-exercises -v
python3 -m unittest discover -s day-02/management-system -v
python3 -m unittest discover -s day-02/csv-analysis -v
```

## Screenshots

None — this is a command-line project. Sample output is shown by the `demo` command and in `csv-analysis/analysis_report.txt`.

## Challenges Faced

- Deciding how invalid data should behave: silently accepting a duplicate id or a negative price would corrupt the data.
- CSV values always arrive as strings, and some cells are blank, so numeric statistics must skip unparseable values instead of crashing.
- Making scripts runnable from the repository root, not only from inside their own folder.

## Solutions

- Custom exception classes with clear messages; validation runs before any change is stored, and the CLI catches `LibraryError` and prints a friendly error.
- A `numeric_values()` helper that converts what it can and skips blanks/text; missing values are counted separately.
- Data-file paths are built from `Path(__file__).resolve().parent`.

## Future Improvements

- Store books in SQLite instead of files, with real queries.
- Add borrow/return (issue) tracking with due dates.
- Add a small web UI or REST API on top of the same `Library` class.
- Edit/delete commands in the CLI (currently add/list/search/stats/demo).
