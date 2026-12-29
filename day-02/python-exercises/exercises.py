"""Day 2 Python exercises: small, pure functions that are easy to test.

Run the demo:  python3 day-02/python-exercises/exercises.py
Run the tests: python3 -m unittest discover -s day-02/python-exercises -v
"""


def is_prime(number):
    """Return True if `number` is a prime number."""
    if number < 2:
        return False
    for divisor in range(2, int(number ** 0.5) + 1):
        if number % divisor == 0:
            return False
    return True


def fibonacci(count):
    """Return the first `count` Fibonacci numbers as a list."""
    if count < 0:
        raise ValueError("count cannot be negative")
    sequence = []
    first, second = 0, 1
    for _ in range(count):
        sequence.append(first)
        first, second = second, first + second
    return sequence


def is_palindrome(text):
    """Return True if `text` reads the same forwards and backwards.

    Case, spaces and punctuation are ignored, so "Race car" is a palindrome.
    """
    cleaned = "".join(char.lower() for char in text if char.isalnum())
    return cleaned == cleaned[::-1]


def word_frequency(sentence):
    """Return a dict counting how often each word appears in `sentence`."""
    frequency = {}
    for word in sentence.lower().split():
        word = word.strip(".,!?;:")
        if word:
            frequency[word] = frequency.get(word, 0) + 1
    return frequency


def fizzbuzz(limit):
    """Return the FizzBuzz sequence from 1 to `limit` as a list of strings."""
    result = []
    for number in range(1, limit + 1):
        if number % 15 == 0:
            result.append("FizzBuzz")
        elif number % 3 == 0:
            result.append("Fizz")
        elif number % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(number))
    return result


def remove_duplicates(items):
    """Return `items` without duplicates, keeping the original order."""
    seen = set()
    unique = []
    for item in items:
        if item not in seen:
            seen.add(item)
            unique.append(item)
    return unique


def second_largest(numbers):
    """Return the second largest distinct value, or None if there is none."""
    distinct = sorted(set(numbers), reverse=True)
    return distinct[1] if len(distinct) >= 2 else None


if __name__ == "__main__":
    print("Primes up to 20:", [n for n in range(21) if is_prime(n)])
    print("Fibonacci(10):", fibonacci(10))
    print("Is 'Race car' a palindrome?", is_palindrome("Race car"))
    print("Word frequency:", word_frequency("Python is fun and Python is easy"))
    print("FizzBuzz(15):", fizzbuzz(15))
    print("Without duplicates:", remove_duplicates([1, 2, 2, 3, 1, 4]))
    print("Second largest of [10, 5, 8, 8]:", second_largest([10, 5, 8, 8]))
