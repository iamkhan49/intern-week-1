# Day 8 — SQL + Laravel CRUD API

## Project Overview
A relational database for departments, users, employees, facilities,
inspections and complaints, plus a Laravel REST API (source) for facilities,
inspections and complaints. The SQL part is runnable and tested with SQLite;
the Laravel part is source-only (see below).

## Problem Statement
Facility data kept in spreadsheets cannot enforce relationships (an inspection
must belong to a real facility) or answer questions such as "which facilities
are poor?" and "how many complaints per facility?" reliably. A normalized SQL
schema with primary/foreign keys, plus an API layer, solves both.

## Features
- Schema with PK/FK relationships, `UNIQUE`, `CHECK` and indexes (`sql/schema.sql`)
- Seed data: 4 departments, 8 users, 8 employees, 6 facilities, 8 inspections, 7 complaints (`sql/seed.sql`)
- Six queries (`sql/queries.sql`): department employees (JOIN), average salary
  per department (GROUP BY + HAVING), highest-paid employee, poor facilities,
  complaint counts per facility (LEFT JOIN), inspection history
- Repeatable runner that builds an in-memory DB and prints every result
- Laravel CRUD API source: routes, controllers, Eloquent models, migrations,
  form-request validation for Facilities / Inspections / Complaints

## Technology Stack
SQL (SQLite for the runnable demo; concepts from the MySQL beginner guide),
Python 3 standard-library `sqlite3` for the runner, PHP/Laravel (source only).

## Architecture
`sql/` holds schema → seed → queries. `database/run_queries.py` loads them
into an in-memory SQLite database, checks foreign keys, and runs each query.
`laravel-api/` mirrors the same tables as an API:
Request → Route → Form Request validation → Controller → Model (Eloquent) →
Database → JSON Response.

## Database Design
- `departments(id PK, name UNIQUE, location)`
- `users(id PK, name, email UNIQUE, password_hash, role CHECK, created_at)`
- `employees(id PK, user_id FK→users UNIQUE, department_id FK→departments, job_title, salary, hired_on)`
- `facilities(id PK, department_id FK→departments, name, type, location, cleanliness_score, status, last_cleaned_at)`
- `inspections(id PK, facility_id FK→facilities CASCADE, inspector_id FK→users, cleanliness/odor/waste scores, notes, inspected_at)`
- `complaints(id PK, facility_id FK→facilities CASCADE, reported_by FK→users, category, description, priority, status, created_at)`

Relationships: a department has many employees and facilities; a facility has
many inspections and complaints; a user inspects/reports many records.

### MySQL differences (brief)
The demo runs on SQLite so it works anywhere with no server. In MySQL you
would typically write `id INT AUTO_INCREMENT PRIMARY KEY`, `VARCHAR(255)`
instead of `TEXT`, `ENUM(...)` or `CHECK`, `DECIMAL(10,2)` for salary,
`ENGINE=InnoDB`, and `NOW()`/`CURRENT_TIMESTAMP` defaults; foreign keys are
enforced by InnoDB without SQLite's `PRAGMA foreign_keys = ON`. JOIN,
GROUP BY/HAVING and aggregate syntax used here are the same in both.

## API Documentation
Laravel source (`laravel-api/`, not run — PHP unavailable here):
`GET/POST /api/facilities`, `GET/PUT|PATCH/DELETE /api/facilities/{id}`, and
the same pattern for `/api/inspections` and `/api/complaints`
(`Route::apiResource`). Create returns 201, validation errors return 422,
lists are paginated (15/page). See `laravel-api/README.md` for the full flow.

## Installation
SQL demo: nothing to install (Python 3 + SQLite). Laravel: needs PHP,
Composer and MySQL/SQLite — steps in `laravel-api/README.md`
(`composer create-project laravel/laravel ...`, copy files in,
`php artisan key:generate`, `php artisan migrate`, `php artisan serve`).

## Environment Variables
SQL demo: none. Laravel: `DB_CONNECTION`, `DB_HOST`, `DB_PORT`,
`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` in `.env` (never commit `.env`).

## How to Run
```bash
python3 day-08/database/run_queries.py
```
Expected: seeded row counts, then Q1–Q6 results (e.g. highest-paid employee
Priya Nair, 95000; poor facilities Hostel Block A Washroom 4.6 and Central
Library Washroom 5.4), ending with "All queries ran successfully."
Alternatively with the sqlite3 CLI:
```bash
sqlite3 :memory: ".read day-08/sql/schema.sql" ".read day-08/sql/seed.sql" ".read day-08/sql/queries.sql"
```

## Screenshots
None — this day is SQL/API source; the runner's printed output above is the
evidence instead of screenshots.

## Challenges Faced
Making the same schema teach MySQL concepts yet run with no database server;
keeping facilities with zero complaints visible in counts; PHP/Laravel not
being available in this environment.

## Solutions
Wrote SQLite-compatible SQL and documented the MySQL equivalents; used
`LEFT JOIN` + `COUNT(c.id)` for complaint counts; shipped Laravel as reviewed
source with honest setup steps instead of claiming it ran.

## Future Improvements
Run the Laravel API against MySQL, add authentication (Sanctum) and policies,
seeders/factories, API tests, and soft deletes.
