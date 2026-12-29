# Day 1 — Programming Fundamentals, DSA & Git

## Project Overview
Fifteen-plus programming exercises plus an Employee Management CLI application.

## Problem Statement
Demonstrate variables, conditions, loops, functions, arrays/objects, stack, queue, hash maps, searching, sorting, recursion and complexity, then apply them in a small CRUD-style program.

## Features
- Exercises: reverse string, palindrome, largest/second-largest, duplicates, missing number, character frequency, first non-repeating character, merge sorted arrays, common elements, stack, queue, maximum subarray sum (Kadane), bubble sort, binary search, factorial.
- Employee CLI: Add, Update, Delete, Search, List, Highest Salary, Average Salary, Department Filter.

## Technology Stack
JavaScript (Node.js), no external libraries.

## Architecture
`exercises/exercises.js` holds pure functions and Stack/Queue classes. `employee-management/employee.js` separates the testable `EmployeeManager` class from the terminal menu, so logic can be tested without typing in the CLI.

## How to Run
```bash
node day-01/exercises/exercises.test.js
node day-01/employee-management/employee.js
```

## Challenges Faced
Keeping second-largest correct when the largest value repeats, and making CLI code testable.

## Solutions
Deduplicated values before finding second-largest; put business logic in a class and kept input/output in a thin menu layer.

## Future Improvements
Persist employees to a JSON file (done properly on Day 2 in Python), add input validation for every menu field.

## Installation
No installation needed — only Node.js.

## Environment Variables
None.

## Screenshots
None (command-line program).

## Database Design
Not applicable — employees are held in memory in the `EmployeeManager` class.

## API Documentation
Not applicable — no API; the class methods are documented in the Features section above.
