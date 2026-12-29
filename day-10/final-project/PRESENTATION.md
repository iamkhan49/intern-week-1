# Presentation Notes — Smart Facility Management Dashboard (10–15 min)

## 1. Problem (2 min)
- Campus facilities get dirty between cleanings; complaints are scattered
  (verbally, on paper); managers can't tell which facility needs attention first.
- Goal: one dashboard showing cleanliness, inspections, complaints and
  predicted hygiene risk, where anyone can report a problem and inspectors
  can record scores.

## 2. What I built / stack (2 min)
- Frontend: HTML/CSS/vanilla JS, no libraries, hostable as a static site
  (GitHub Pages live link), data in localStorage for the demo.
- Backend: zero-dependency Node.js REST API (built-in `http`).
- Database: SQL schema (users, facilities, inspections, complaints) from Day 8.
- ML: Day 4 hygiene-risk feature logic ported to a small JS function.
- Mention how it ties the training together: JS (Day 5), SQL/Laravel concepts
  (Day 8), Angular dashboard idea (Day 9), ML (Day 4), Node API (Day 7).

## 3. Architecture & data flow (2–3 min)
- Draw: Browser → (demo) localStorage / (full version) Node API → SQL DB.
- Frontend mirrors the API resource shapes, so switching from localStorage
  to `fetch('/api/...')` is a small change.
- Risk flow: cleanliness/odor/waste/complaints/footfall/hours-since-cleaning
  → weighted score → Low/Medium/High + reasons a manager can act on.

## 4. Live demo steps (4–5 min)
1. Open the hosted frontend. Point at metrics: average cleanliness, poor
   facilities, open complaints, high-risk count.
2. Charts: worst facilities are obvious from the bar chart; doughnut shows
   status split.
3. Search "washroom", filter status = poor, sort by risk. Open
   Hostel Block A Washroom details — High risk with reasons.
4. Add an inspection for Central Library Washroom with good scores →
   metrics, chart, card and risk update immediately.
5. Submit a complaint with an empty/short description → validation message;
   then a valid one → it appears and open-complaint counts rise.
6. Reload the page → data persists (localStorage). Reset demo data.
7. (Optional, terminal) `node backend/server.js`, `curl /api/health`,
   `curl /api/facilities`, POST an inspection, show a 422 validation error.

## 5. Key decisions (1–2 min)
- No frontend libraries/build step: the live link can never break from a
  missing dependency, and every line is explainable.
- Relative paths only, so it works under the GitHub Pages project sub-path.
- Transparent weighted risk score instead of a black box: managers see *why*.
- Validation on both sides (browser forms and API), HTML-escaping user input.

## 6. Hardest problem (1 min)
- Making one project demo reliably as a static page while still being a real
  full-stack design (API + schema + ML). Solved by mirroring resource shapes
  and keeping the frontend self-contained; also hand-drawing canvas charts
  and keeping the Day 4 logic identical in `ml/` and the frontend.

## 7. With another week (1 min)
- Wire frontend to the backend, persist in SQLite/MySQL, login + roles
  (admin/inspector/student), serve the trained Day 4 model, complaint status
  workflow in the UI, high-risk alerts, tests and CI.

## Closing line
"This started as separate daily exercises; the final project connects them —
data, API, dashboard and prediction — into one tool a facility manager could
actually open every morning."
