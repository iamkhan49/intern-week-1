"""Unit tests for exercises.py (standard-library unittest)."""

import unittest

from exercises import (
    fibonacci,
    fizzbuzz,
    is_palindrome,
    is_prime,
    remove_duplicates,
    second_largest,
    word_frequency,
)


class TestExercises(unittest.TestCase):
    def test_is_prime(self):
        self.assertTrue(is_prime(2))
        self.assertTrue(is_prime(17))
        self.assertFalse(is_prime(1))
        self.assertFalse(is_prime(18))

    def test_fibonacci(self):
        self.assertEqual(fibonacci(0), [])
        self.assertEqual(fibonacci(7), [0, 1, 1, 2, 3, 5, 8])
        with self.assertRaises(ValueError):
            fibonacci(-1)

    def test_is_palindrome(self):
        self.assertTrue(is_palindrome("Race car"))
        self.assertFalse(is_palindrome("Python"))

    def test_word_frequency(self):
        self.assertEqual(
            word_frequency("Python is fun, Python is easy"),
            {"python": 2, "is": 2, "fun": 1, "easy": 1},
        )

    def test_fizzbuzz(self):
        self.assertEqual(fizzbuzz(5), ["1", "2", "Fizz", "4", "Buzz"])
        self.assertEqual(fizzbuzz(15)[-1], "FizzBuzz")

    def test_remove_duplicates(self):
        self.assertEqual(remove_duplicates([1, 2, 2, 3, 1]), [1, 2, 3])

    def test_second_largest(self):
        self.assertEqual(second_largest([10, 5, 8, 8]), 8)
        self.assertIsNone(second_largest([7, 7]))


if __name__ == "__main__":
    unittest.main()
