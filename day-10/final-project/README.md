# Day 10 — Final Project: Smart Facility Management Dashboard

## Project Overview
A complete web-path final project combining the training: a hostable static
dashboard (frontend), a zero-dependency Node.js API (backend), a SQL schema
(database) and the Day 4 hygiene-risk logic (ml). The frontend is the
GitHub Pages live-link candidate: entry point `frontend/index.html`, only
relative paths (`styles.css`, `app.js`), no libraries, no build step.

## Problem Statement
Campus facilities (washrooms, canteen, lobbies) get dirty between cleanings,
complaints are scattered, and managers cannot see which facility needs
attention first. This dashboard makes cleanliness, inspections, complaints
and predicted hygiene risk visible in one place, and lets users add
inspections/complaints with validation.

## Features
- Dashboard metrics: facilities, average cleanliness, poor count, open complaints, inspections, high-risk count
- Charts drawn in plain JS on `<canvas>`: cleanliness bar chart, status doughnut + legend
- Facility cards with search, status/type filters, sort (cleanliness/name/complaints/risk)
- Facility details panel with scores, hygiene-risk label + reasons, record counts
- Add-inspection and add-complaint forms with validation; updates metrics/charts immediately
- Persistence in `localStorage` (survives reload) + "Reset demo data" button
- Responsive layout (single column on mobile), labelled controls, HTML-escaping of user input
- Backend REST API with validation and JSON error handling; SQL schema; ML risk function

## Technology Stack
HTML/CSS/vanilla JavaScript (frontend, no libraries), Node.js built-in
`http` module (backend, zero dependencies), SQL (SQLite/MySQL-style schema),
rule-based JS port of the Day 4 ML feature logic.

## Architecture
```
Browser (frontend/index.html + styles.css + app.js)
  ├─ seed data → localStorage (demo persistence, works on GitHub Pages)
  └─ same resource shapes as backend API
Backend (backend/server.js)  REST /api/facilities|inspections|complaints
Database (database/schema.sql)  users, facilities, inspections, complaints
ML (ml/hygiene-risk.js)  cleanliness/odor/waste/complaints/footfall/hours → risk
```
The frontend intentionally does not require the backend, so the hosted demo
never breaks; wiring it to the API is a small `fetch` change (see Future
Improvements). Data flow in the demo: form → validation → state update →
`localStorage` → re-render metrics, charts, list and details.

## Database Design
`users(id, name, email UNIQUE, password_hash, role)`,
`facilities(id, name, type, location, cleanliness/odor/waste scores, footfall, status, last_cleaned_at)`,
`inspections(id, facility_id FK, inspector_id FK, scores, notes, inspected_at)`,
`complaints(id, facility_id FK, reported_by FK, category, description, priority, status, created_at)`.
Full DDL in `database/schema.sql`; it extends the Day 8 schema.

## API Documentation
Base: `http://localhost:3000` (backend). JSON in/out, CORS enabled.
| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{status:"ok"}` |
| GET | `/api/facilities` | list facilities |
| GET | `/api/facilities/:id` | one facility (404 if missing) |
| POST | `/api/facilities` | create (name/type/location/cleanliness 0–10) → 201 |
| GET | `/api/inspections` | list inspections |
| POST | `/api/inspections` | create; also updates the facility score/status → 201 |
| GET | `/api/complaints` | list complaints |
| POST | `/api/complaints` | create → 201 |
| PATCH | `/api/complaints/:id` | update status (open/in_progress/resolved) |
Invalid input returns `422 {error: "..."}`; unknown routes `404`.

## Installation
Frontend: none — open the file or serve the folder. Backend: Node.js 18+,
no `npm install` needed (zero dependencies).

## Environment Variables
Frontend: none. Backend: `PORT` (default `3000`), e.g. `PORT=3107 node server.js`.

## How to Run
Frontend (any static server, or just open the file):
```bash
python3 -m http.server 8000 --directory day-10/final-project/frontend
# open http://localhost:8000/
```
On GitHub Pages it is served from `day-10/final-project/frontend/` in the
repo — relative paths make that work under the project sub-path.
Backend:
```bash
node day-10/final-project/backend/server.js
curl http://localhost:3000/api/health
curl http://localhost:3000/api/facilities
```
ML check: see `ml/README.md`.

## Screenshots
None captured in this environment; open the frontend (above) to see the
dashboard, charts and forms. No screenshot is claimed.

## Challenges Faced
Making one demo work both as a static hosted page and as a full-stack
project; drawing charts without a library; keeping Day 4 ML logic usable in
the browser; validating forms and escaping user input with no framework.

## Solutions
Standalone frontend with seed data + `localStorage`, mirroring the API's
resource shapes; hand-drawn canvas bar/doughnut charts; transparent
weighted-score port of the Day 4 features with reasons; explicit validation
functions and `escapeHtml` on every user-entered value.

## Future Improvements
Connect the frontend to the backend with `fetch`, persist the backend in
SQLite/MySQL using `database/schema.sql`, add login/roles, serve the real
Day 4 trained model, add complaint status actions in the UI, notifications
for high-risk facilities, and automated tests.
