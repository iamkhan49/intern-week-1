"""Library management system built with object-oriented programming.

A `Book` is one record. A `Library` owns a collection of books and provides
Add / Update / Delete / Search / Filter / Sort / Statistics operations, plus
JSON and CSV storage. Invalid operations raise clear custom exceptions
instead of failing silently, so callers (CLI, tests) can show a useful
message to the user.
"""

import csv
import json
from dataclasses import asdict, dataclass


class LibraryError(Exception):
    """Base class for all library errors."""


class DuplicateBookError(LibraryError):
    """Raised when adding a book whose id already exists."""


class BookNotFoundError(LibraryError):
    """Raised when an operation refers to a book id that does not exist."""


class ValidationError(LibraryError):
    """Raised when book data is invalid (empty title, negative price, ...)."""


@dataclass
class Book:
    book_id: int
    title: str
    author: str
    category: str
    price: float
    stock: int
    year: int

    def validate(self):
        if not isinstance(self.book_id, int) or self.book_id <= 0:
            raise ValidationError("book_id must be a positive integer")
        if not self.title.strip():
            raise ValidationError("title cannot be empty")
        if not self.author.strip():
            raise ValidationError("author cannot be empty")
        if not self.category.strip():
            raise ValidationError("category cannot be empty")
        if self.price < 0:
            raise ValidationError("price cannot be negative")
        if self.stock < 0:
            raise ValidationError("stock cannot be negative")
        if not 1000 <= self.year <= 2100:
            raise ValidationError("year must be between 1000 and 2100")
        return self


class Library:
    """In-memory collection of books with file storage."""

    def __init__(self):
        self._books = {}  # book_id -> Book

    # ----- Create / Update / Delete -------------------------------------
    def add_book(self, book):
        book.validate()
        if book.book_id in self._books:
            raise DuplicateBookError(f"Book id {book.book_id} already exists")
        self._books[book.book_id] = book
        return book

    def update_book(self, book_id, **changes):
        book = self.get_book(book_id)
        allowed = {"title", "author", "category", "price", "stock", "year"}
        unknown = set(changes) - allowed
        if unknown:
            raise ValidationError(f"Unknown field(s): {', '.join(sorted(unknown))}")
        updated = Book(**{**asdict(book), **changes})
        updated.validate()  # validate before replacing, so bad data changes nothing
        self._books[book_id] = updated
        return updated

    def delete_book(self, book_id):
        book = self.get_book(book_id)
        del self._books[book_id]
        return book

    # ----- Read: get / search / filter / sort ---------------------------
    def get_book(self, book_id):
        try:
            return self._books[book_id]
        except KeyError:
            raise BookNotFoundError(f"No book with id {book_id}") from None

    def list_books(self):
        return [self._books[book_id] for book_id in sorted(self._books)]

    def search(self, keyword):
        """Case-insensitive search across title, author and category."""
        keyword = keyword.strip().lower()
        if not keyword:
            return self.list_books()
        return [
            book
            for book in self.list_books()
            if keyword in book.title.lower()
            or keyword in book.author.lower()
            or keyword in book.category.lower()
        ]

    def filter_books(self, category=None, min_price=None, max_price=None, in_stock=None):
        result = self.list_books()
        if category is not None:
            result = [b for b in result if b.category.lower() == category.lower()]
        if min_price is not None:
            result = [b for b in result if b.price >= min_price]
        if max_price is not None:
            result = [b for b in result if b.price <= max_price]
        if in_stock is not None:
            result = [b for b in result if (b.stock > 0) == in_stock]
        return result

    def sort_books(self, key="title", reverse=False):
        allowed = {"title", "author", "category", "price", "stock", "year"}
        if key not in allowed:
            raise ValidationError(f"Cannot sort by '{key}'. Choose from {sorted(allowed)}")
        return sorted(self.list_books(), key=lambda b: getattr(b, key), reverse=reverse)

    # ----- Statistics ----------------------------------------------------
    def statistics(self):
        books = self.list_books()
        if not books:
            return {
                "total_books": 0, "total_stock": 0, "total_value": 0.0,
                "average_price": 0.0, "categories": {}, "out_of_stock": 0,
                "most_expensive": None,
            }
        categories = {}
        for book in books:
            categories[book.category] = categories.get(book.category, 0) + 1
        return {
            "total_books": len(books),
            "total_stock": sum(b.stock for b in books),
            "total_value": round(sum(b.price * b.stock for b in books), 2),
            "average_price": round(sum(b.price for b in books) / len(books), 2),
            "categories": categories,
            "out_of_stock": sum(1 for b in books if b.stock == 0),
            "most_expensive": max(books, key=lambda b: b.price).title,
        }

    # ----- Storage: JSON and CSV ----------------------------------------
    def save_json(self, path):
        with open(path, "w", encoding="utf-8") as file:
            json.dump([asdict(b) for b in self.list_books()], file, indent=2)

    @classmethod
    def load_json(cls, path):
        library = cls()
        with open(path, encoding="utf-8") as file:
            for record in json.load(file):
                library.add_book(Book(**record))
        return library

    def save_csv(self, path):
        fieldnames = ["book_id", "title", "author", "category", "price", "stock", "year"]
        with open(path, "w", newline="", encoding="utf-8") as file:
            writer = csv.DictWriter(file, fieldnames=fieldnames)
            writer.writeheader()
            for book in self.list_books():
                writer.writerow(asdict(book))

    @classmethod
    def load_csv(cls, path):
        library = cls()
        with open(path, newline="", encoding="utf-8") as file:
            for row in csv.DictReader(file):
                library.add_book(
                    Book(
                        book_id=int(row["book_id"]),
                        title=row["title"],
                        author=row["author"],
                        category=row["category"],
                        price=float(row["price"]),
                        stock=int(row["stock"]),
                        year=int(row["year"]),
                    )
                )
        return library
