# Day 9 — Angular Facility Inspection Dashboard

## Project Overview
An Angular (standalone components) dashboard for facility inspections:
metrics, searchable facility list, facility detail, a validated inspection
form and inspection history, backed by an injectable HTTP service with
mock-data fallback.

**Honest status:** this is complete Angular *source*. It was **not built or
served here** — the Angular CLI is not installed in this environment and was
not installed for this exercise. TypeScript imports/paths were checked for
consistency, and the JSON configs parse, but `ng serve` still needs to be run
on a machine with Node + Angular CLI to confirm the build.

## Problem Statement
Inspectors need one screen to see which facilities are worst, open a
facility's history, and submit a new inspection with validated scores —
instead of paper forms that nobody aggregates.

## Features
- Dashboard metrics: total facilities, average cleanliness, poor count, open complaints, worst-3 list
- Facility list with live search, status filter, and sort (cleanliness / name / complaints)
- Facility detail page (route parameter) with its inspection history
- Reactive inspection form with required/range (0–10) validation and error message
- Inspection history table, newest first
- `FacilityService` using `HttpClient`, RxJS `Observable`/`map`/`catchError`,
  falling back to mock data when the API is offline
- Routing: `/`, `/facilities`, `/facilities/:id`, `/inspections/new`, `/inspections/history`

## Technology Stack
Angular 17 (standalone components), TypeScript, RxJS, Reactive Forms.
No UI library — small inline component styles.

## Architecture
`src/main.ts` bootstraps the app with `provideRouter` + `provideHttpClient`.
Pages in `src/app/pages/` depend only on `FacilityService`
(`src/app/services/`), which owns all HTTP calls and mock fallback; shared
shapes live in `src/app/models/facility.model.ts`. `api-integration/`
documents the API contract and a sample `mock-api.json`.

## Database Design
No database in the frontend. It consumes the Day 8 schema (facilities,
inspections, complaints) through the API; see `../day-08/README.md`.

## API Documentation
`GET /api/facilities`, `GET /api/inspections`, `POST /api/inspections` —
details and expected JSON in `api-integration/README.md`.

## Installation
Requires Node.js 18+ and npm. Angular CLI is a dev dependency, so:
```bash
cd day-09/angular-app
npm install
```

## Environment Variables
None via `.env`; the API base URL is `apiUrl` in
`src/environments/environment.ts` (default `http://127.0.0.1:8000/api`,
the Day 8 Laravel API). Change it there for the Day 10 Node API (port 3000).

## How to Run
```bash
cd day-09/angular-app
npm install
npx ng serve        # or: npm start
```
Then open http://localhost:4200/. With no API running, the service's
`catchError` fallback shows mock data, so every page still demos.
Production build: `npx ng build`.

## Screenshots
None — the app was not built/served in this environment (Angular CLI
unavailable/not installed), so no screenshot is claimed.

## Challenges Faced
Keeping the app demoable without a running backend; consistent imports across
standalone components; no Angular CLI here to verify the build.

## Solutions
Mock fallback inside the service via RxJS `catchError`; one models file as
the single source of types; verified every relative import resolves and all
JSON configs parse, and documented the exact `ng serve` steps.

## Future Improvements
Run and fix any build issues with the real CLI, add unit tests, auth
interceptor, charts, pagination, and snake_case→camelCase mapping for the
Laravel API.
