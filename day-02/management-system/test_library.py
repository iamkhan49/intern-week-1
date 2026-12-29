"""Unit tests for the library management system."""

import tempfile
import unittest
from pathlib import Path

from library import Book, BookNotFoundError, DuplicateBookError, Library, ValidationError


def sample_library():
    library = Library()
    library.add_book(Book(1, "Python Basics", "Asha Rao", "Programming", 450, 10, 2022))
    library.add_book(Book(2, "Data Science Intro", "Ravi Kumar", "Data Science", 750, 0, 2023))
    library.add_book(Book(3, "Modern History", "Meena Shah", "History", 300, 5, 2020))
    return library


class TestLibrary(unittest.TestCase):
    def test_add_and_get(self):
        library = sample_library()
        self.assertEqual(library.get_book(1).title, "Python Basics")
        self.assertEqual(len(library.list_books()), 3)

    def test_duplicate_id_rejected(self):
        library = sample_library()
        with self.assertRaises(DuplicateBookError):
            library.add_book(Book(1, "Copy", "X", "Programming", 100, 1, 2024))

    def test_invalid_book_rejected(self):
        library = Library()
        with self.assertRaises(ValidationError):
            library.add_book(Book(1, "", "X", "Programming", 100, 1, 2024))
        with self.assertRaises(ValidationError):
            library.add_book(Book(2, "Title", "X", "Programming", -5, 1, 2024))

    def test_update_and_delete(self):
        library = sample_library()
        library.update_book(1, price=399)
        self.assertEqual(library.get_book(1).price, 399)
        with self.assertRaises(ValidationError):
            library.update_book(1, unknown_field=1)
        library.delete_book(3)
        with self.assertRaises(BookNotFoundError):
            library.get_book(3)

    def test_search_filter_sort(self):
        library = sample_library()
        self.assertEqual([b.book_id for b in library.search("python")], [1])
        self.assertEqual(
            [b.book_id for b in library.filter_books(in_stock=False)], [2]
        )
        self.assertEqual(
            [b.book_id for b in library.filter_books(max_price=500)], [1, 3]
        )
        self.assertEqual(
            [b.book_id for b in library.sort_books(key="price", reverse=True)],
            [2, 1, 3],
        )
        with self.assertRaises(ValidationError):
            library.sort_books(key="isbn")

    def test_statistics(self):
        stats = sample_library().statistics()
        self.assertEqual(stats["total_books"], 3)
        self.assertEqual(stats["total_stock"], 15)
        self.assertEqual(stats["out_of_stock"], 1)
        self.assertEqual(stats["most_expensive"], "Data Science Intro")

    def test_json_and_csv_round_trip(self):
        library = sample_library()
        with tempfile.TemporaryDirectory() as folder:
            json_path = Path(folder) / "books.json"
            csv_path = Path(folder) / "books.csv"
            library.save_json(json_path)
            library.save_csv(csv_path)
            self.assertEqual(Library.load_json(json_path).get_book(2).stock, 0)
            self.assertEqual(Library.load_csv(csv_path).get_book(1).price, 450)


if __name__ == "__main__":
    unittest.main()
