# 10-Day Intern Technical Training & Domain Assessment

**Anas Ahmad Khan** — AI/ML and Web Development, 10 working days of self-study, hands-on assignments and a final project.

Teacher's instruction: *"Deployment is required depending on the project. Along with your GitHub link, please submit the live hosted link for the projects where live hosting will be feasible."*

## Submission Links

| Project | GitHub | Live hosted link | Hosting status |
|---|---|---|---|
| Full repository (all 10 days) | https://github.com/iamkhan49/intern-week-1 | — | Code + documentation |
| Landing page (links to live projects) | — | https://iamkhan49.github.io/intern-week-1/ | GitHub Pages (see enable step below) |
| Day 5 — JavaScript Employee Dashboard | day-05/employee-dashboard/ | https://iamkhan49.github.io/intern-week-1/day-05/employee-dashboard/ | GitHub Pages (static, feasible) |
| Day 10 — Smart Facility Management Dashboard (final project) | day-10/final-project/frontend/ | https://iamkhan49.github.io/intern-week-1/day-10/final-project/frontend/ | GitHub Pages (static, feasible) |
| Day 1 — Programming + Employee CLI | day-01/ | Not live-hosted | Command-line program; run locally with Node |
| Day 2 — Python management + CSV analysis | day-02/ | Not live-hosted | CLI/scripts; run locally with Python |
| Day 3 — Data analysis + visualizations | day-03/ | Not live-hosted | Analysis scripts + SVG charts in repo |
| Day 4 — ML hygiene risk prediction | day-04/ | Not live-hosted | Model training/evaluation scripts; metrics + predictions in repo |
| Day 6 — TypeScript + React dashboard | day-06/ | Not live-hosted | Source only here; needs `npm install` + build (Vite) before hosting |
| Day 7 — Next.js + Node/Express API | day-07/ | Not live-hosted | Needs a Node host for the API; plain-Node API runs locally |
| Day 8 — SQL + Laravel API | day-08/ | Not live-hosted | SQL tested on SQLite; Laravel source needs PHP/Laravel host |
| Day 9 — Angular dashboard | day-09/ | Not live-hosted | Source only here; needs Angular build before hosting |

> **GitHub Pages enable step (one time):** in the repository go to **Settings → Pages → Build and deployment → Deploy from a branch → Branch: `main` / `(root)` → Save**. The live links above then serve the root landing page, Day 5 and Day 10. Until Pages is enabled those URLs will return 404.

## Learning modules provided by the teacher

This work follows the 10-Day Intern Technical Training & Domain Assessment document and the learning modules shared for it: JavaScript, React, Next.js, Node.js/Express/ES6, Prisma + PostgreSQL, MySQL beginner guide, and MongoDB.

## Repository structure

```text
intern-week-1/
├── index.html                  # Landing page for GitHub Pages (links Day 5 + Day 10)
├── day-01/  exercises/  employee-management/  README.md
├── day-02/  python-exercises/  management-system/  csv-analysis/  README.md
├── day-03/  dataset/  data-cleaning/  analysis/  visualizations/  README.md
├── day-04/  dataset/  preprocessing/  models/  evaluation/  predictions/  README.md
├── day-05/  javascript/  employee-dashboard/  README.md
├── day-06/  typescript/  react-app/  README.md
├── day-07/  nextjs-app/  node-api/  README.md
├── day-08/  sql/  database/  laravel-api/  README.md
├── day-09/  angular-app/  api-integration/  README.md
└── day-10/  final-project/  frontend/  backend/  database/  ml/  PRESENTATION.md  README.md
```

## What each day contains

- **Day 1 — Programming Fundamentals, DSA & Git:** 15+ exercises (stack, queue, Kadane, binary search, sorting…) with tests; Employee Management CLI (add/update/delete/search/list/highest & average salary/department filter).
- **Day 2 — Python:** exercises; library management system (OOP, JSON/CSV storage, custom exceptions, statistics); CSV analysis (count, missing, duplicates, averages, min/max, category stats). 18 unit tests.
- **Day 3 — Data & AI/ML:** facility dataset with intentional missing/duplicate/invalid rows, cleaning pipeline (62 → 60 rows), NumPy/Pandas analysis, 5 SVG visualizations, insights (e.g. cleanliness vs complaints r = −0.81).
- **Day 4 — Machine Learning:** facility hygiene risk prediction comparing from-scratch logistic regression (accuracy 0.9333, F1 0.9474) vs decision tree (0.8667, F1 0.8974), with preprocessing, EDA, evaluation and predictions. scikit-learn was unavailable in the build environment, so both models are honest from-scratch NumPy implementations.
- **Day 5 — JavaScript:** modern JS exercises; Employee Dashboard static site (no libraries) with search/filter/sort/details/CRUD and validation. **Live-hosted.**
- **Day 6 — TypeScript + React:** TypeScript exercises (interfaces, generics, guards, enums, classes); React Employee Dashboard (Vite, reusable components, custom hook, stats, CRUD).
- **Day 7 — Next.js + Node.js:** Next.js App Router app (`/employees`, `/employees/[id]`, `/employees/create`, loading/error states); Node API (routes/controllers/services/models/middleware/utils) with a zero-dependency runnable server plus Express version.
- **Day 8 — Database + Laravel:** SQL schema/seed/queries (6 tables, JOIN/GROUP BY/HAVING) tested on SQLite; Laravel CRUD API source for Facilities/Inspections/Complaints.
- **Day 9 — Angular:** Facility Inspection Dashboard source (standalone components, routing, reactive forms, HttpClient service with RxJS + mock fallback).
- **Day 10 — Final Project (Web):** Smart Facility Management Dashboard static frontend (metrics, charts, facilities/inspections/complaints, localStorage) **live-hosted**, plus Node backend source, database schema, ML risk logic, and a 10–15 minute presentation script.

## What was tested vs source-only (honest status)

| Day | Status | Evidence |
|---|---|---|
| 1 | ✅ Tested | `node day-01/exercises/exercises.test.js` — all passed; CLI logic exercised |
| 2 | ✅ Tested | 18 unit tests OK; CLI demo + CSV analysis run |
| 3 | ✅ Tested | `python3 day-03/run_all.py` exit 0; cleaned data, summary, 5 SVG charts generated |
| 4 | ✅ Tested | `python3 day-04/main.py` exit 0; metrics + predictions generated |
| 5 | ✅ Tested | JS exercises run; dashboard files served HTTP 200; `node --check` OK |
| 6 | 📄 Source only | React/TypeScript not compiled here (no `npm install`); imports/types checked for consistency; run steps in day README |
| 7 | ⚠️ Partial | Plain-Node API run + curl-tested (201/400/404/409 cases); Next.js + Express source only |
| 8 | ⚠️ Partial | SQL run on SQLite (all 6 queries OK); Laravel source only (PHP unavailable) |
| 9 | 📄 Source only | Angular not built here (CLI unavailable); JSON/imports checked; `ng serve` steps in README |
| 10 | ✅ Tested | Frontend files served HTTP 200, JS syntax OK; backend API curl-tested; ML function tested. Not browser-rendered in build environment |

## How to run locally

```bash
node day-01/exercises/exercises.test.js
python3 -m unittest discover -s day-02/management-system
python3 day-03/run_all.py
python3 day-04/main.py
python3 day-08/database/run_queries.py
node day-07/node-api/server.js        # API on http://localhost:4000
node day-10/final-project/backend/server.js
# Static sites: open day-05/employee-dashboard/index.html or
# day-10/final-project/frontend/index.html, or serve the repo root:
python3 -m http.server 8000
```

Each day's README has full installation, environment variables, API documentation (where applicable), challenges and solutions.

## How to push / host

```bash
git init
git add .
git commit -m "10-day intern technical training"
git branch -M main
git remote add origin https://github.com/iamkhan49/intern-week-1.git
git push -u origin main
```

Then enable GitHub Pages as described in Submission Links above. Day 5 and Day 10 use only relative paths, so they work under the Pages sub-path without changes.

## Presentation

Day 10 presentation notes (10–15 minutes): `day-10/final-project/PRESENTATION.md`.
