"""Command-line entry point for the library management system.

Examples (from the repository root):
    python3 day-02/management-system/main.py demo
    python3 day-02/management-system/main.py list
    python3 day-02/management-system/main.py search python
    python3 day-02/management-system/main.py stats
    python3 day-02/management-system/main.py add 9 "Clean Code" "Robert Martin" Programming 899 4 2008

Data is stored in sample_data.json next to this script, so the commands work
from any working directory.
"""

import argparse
import sys
from pathlib import Path

from library import Book, Library, LibraryError

DATA_FILE = Path(__file__).resolve().parent / "sample_data.json"


def print_books(books):
    if not books:
        print("No books found.")
        return
    for book in books:
        print(
            f"[{book.book_id}] {book.title} by {book.author} "
            f"({book.category}, {book.year}) - Rs.{book.price:.0f}, stock {book.stock}"
        )


def run_demo():
    """Small self-contained demo of every operation (does not edit the data file)."""
    library = Library.load_json(DATA_FILE)
    print("== All books ==")
    print_books(library.list_books())
    print("\n== Search 'python' ==")
    print_books(library.search("python"))
    print("\n== Filter: Programming books under Rs.600 ==")
    print_books(library.filter_books(category="Programming", max_price=600))
    print("\n== Sorted by price (highest first) ==")
    print_books(library.sort_books(key="price", reverse=True))
    print("\n== Add, update, delete ==")
    library.add_book(Book(99, "Demo Book", "Demo Author", "Programming", 499, 3, 2024))
    print("Added:", library.get_book(99).title)
    library.update_book(99, price=399, stock=5)
    print("Updated price/stock:", library.get_book(99).price, library.get_book(99).stock)
    library.delete_book(99)
    print("Deleted book 99")
    try:
        library.add_book(Book(1, "Duplicate", "Someone", "Programming", 100, 1, 2020))
    except LibraryError as error:
        print("Expected error handled:", error)
    print("\n== Statistics ==")
    for key, value in library.statistics().items():
        print(f"{key}: {value}")


def main(argv=None):
    parser = argparse.ArgumentParser(description="Library management system")
    subparsers = parser.add_subparsers(dest="command")
    subparsers.add_parser("demo", help="run a demo of all operations")
    subparsers.add_parser("list", help="list all books")
    search_parser = subparsers.add_parser("search", help="search by keyword")
    search_parser.add_argument("keyword")
    subparsers.add_parser("stats", help="show statistics")
    add_parser = subparsers.add_parser("add", help="add a book and save it")
    add_parser.add_argument("book_id", type=int)
    add_parser.add_argument("title")
    add_parser.add_argument("author")
    add_parser.add_argument("category")
    add_parser.add_argument("price", type=float)
    add_parser.add_argument("stock", type=int)
    add_parser.add_argument("year", type=int)

    args = parser.parse_args(argv)
    command = args.command or "demo"
    try:
        if command == "demo":
            run_demo()
        elif command == "list":
            print_books(Library.load_json(DATA_FILE).list_books())
        elif command == "search":
            print_books(Library.load_json(DATA_FILE).search(args.keyword))
        elif command == "stats":
            for key, value in Library.load_json(DATA_FILE).statistics().items():
                print(f"{key}: {value}")
        elif command == "add":
            library = Library.load_json(DATA_FILE)
            library.add_book(
                Book(args.book_id, args.title, args.author, args.category,
                     args.price, args.stock, args.year)
            )
            library.save_json(DATA_FILE)
            print(f"Added book {args.book_id}: {args.title}")
    except LibraryError as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
