# Day 5 — JavaScript & Employee Dashboard (Vanilla JS)

## Project Overview
A static Employee Dashboard built with plain HTML, CSS and JavaScript (no libraries or frameworks), plus three runnable JavaScript exercise files. The dashboard loads employee data from `employees.json` with `fetch()` and supports full in-browser CRUD.

Live link (GitHub Pages): https://iamkhan49.github.io/intern-week-1/day-05/employee-dashboard/

## Problem Statement
Manage a small company's employees — view, search, filter, sort and maintain records — using only browser fundamentals, to understand DOM manipulation, events and modern JavaScript before moving to React (Day 6).

## Features
- Employee list as cards, loaded asynchronously from JSON (`fetch` + `async/await`)
- Search by name, role or email; filter by department; sort by name, salary or joining date
- Statistics: total employees, average salary, department count, total payroll (computed with `reduce`)
- View details, add, edit and delete employees
- Form validation: required fields, email format, positive salary, duplicate-email check
- Inline data fallback so the page also works when opened via `file://` (where browsers block `fetch` of local files)
- Exercises: array methods (`map`/`filter`/`reduce`), closures, promises & `async/await`

## Technology Stack
- HTML5, CSS3 (grid/flexbox, custom properties), vanilla JavaScript (ES6+)
- No dependencies, no build step

## Architecture
```
day-05/
├── javascript/
│   ├── 01-array-methods.js     # map / filter / reduce / find / sort
│   ├── 02-closures.js          # private state, function factories
│   └── 03-promises-async.js    # promises, async/await, Promise.all
└── employee-dashboard/
    ├── index.html              # page structure + dialogs
    ├── styles.css              # all styling
    ├── app.js                  # state, rendering, events, validation
    └── employees.json          # sample data fetched at runtime
```
All asset paths are relative (`styles.css`, `app.js`, `employees.json`), so the dashboard works from any sub-path, including GitHub Pages. State lives in one `employees` array in `app.js`; every change re-renders the grid and statistics.

## Database Design
No database. Data is a JSON array of employee objects:
```json
{ "id": 1, "name": "Aarav Sharma", "email": "aarav.sharma@example.com",
  "department": "Engineering", "role": "Software Engineer",
  "salary": 85000, "joiningDate": "2023-04-10" }
```
Changes are kept in memory only and reset on page reload.

## API Documentation
Not applicable — no backend. The dashboard reads the static `employees.json` file with `fetch("employees.json")`.

## Installation
None. There is nothing to install.

## Environment Variables
None.

## How to Run
- **Live:** open https://iamkhan49.github.io/intern-week-1/day-05/employee-dashboard/
- **Local server (recommended):** `cd employee-dashboard && python3 -m http.server 8000`, then open http://localhost:8000
- **Direct file:** open `employee-dashboard/index.html` in a browser (inline fallback data is used)
- **Exercises:** `node javascript/01-array-methods.js` (same for `02` and `03`)

## Screenshots
None yet — open the live link above to see the dashboard.

## Challenges Faced
- `fetch()` of a local JSON file is blocked under `file://` due to CORS.
- Rendering user-entered text safely without a framework.

## Solutions
- Try `fetch("employees.json")` first; on failure, fall back to an inline copy of the same sample data.
- Escape all employee fields with an `escapeHtml()` helper before inserting them into the DOM.

## Future Improvements
- Persist changes in `localStorage`
- Connect to the Day 7 REST API instead of a static JSON file
- Pagination and CSV export
