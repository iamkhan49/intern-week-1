# Day 7 — Next.js Front End + Node/Express API

## Project Overview
A full-stack employee management system in two parts: a Next.js (App Router) front end and a Node.js REST API. The API ships in two equivalent forms — a **zero-dependency plain Node server** (`node-api/server.js`, runs with no install) and an **Express version** (`node-api/app-express.js`) — sharing the same routes/controllers/services/models/middleware/utils layers.

> Honest status: the plain Node API was run and tested with `curl` in this environment. The Next.js app and the Express version are source-only here (dependencies were not installed); run them with the steps below.

## Problem Statement
Move from in-browser sample data to a real client–server architecture: a REST API that owns employee data and validation, and a server-rendered front end that consumes it.

## Features
- REST API: full CRUD for employees, search/department query filters, health endpoint
- Server-side validation (required fields, email format, department list, positive salary, date format) and duplicate-email protection (`409`)
- Consistent JSON responses and error handling (`400`/`404`/`409`/`500`)
- Next.js App Router: home page with stats, employee list, dynamic details route `/employees/[id]`, create form at `/employees/create`
- `loading.tsx` and `error.tsx` boundaries; seed-data fallback if the API is offline

## Technology Stack
- Front end: Next.js 14 (App Router), React 18, TypeScript
- Back end: Node.js (`node:http`) and Express 4 versions
- No database yet — in-memory model layer

## Architecture
```
day-07/
├── nextjs-app/
│   ├── app/
│   │   ├── layout.tsx                  # root layout + navigation
│   │   ├── page.tsx                    # home + statistics (Server Component)
│   │   ├── loading.tsx / error.tsx     # loading & error boundaries
│   │   └── employees/
│   │       ├── page.tsx                # list
│   │       ├── [id]/page.tsx           # dynamic details route
│   │       └── create/page.tsx         # create form (Client Component)
│   ├── components/EmployeeCard.tsx
│   └── lib/  (data.ts types+seed, api.ts API client)
└── node-api/
    ├── server.js                       # zero-dependency node:http server
    ├── app-express.js                  # Express entry point
    └── src/
        ├── routes/employeeRoutes.js
        ├── controllers/employeeController.js
        ├── services/employeeService.js # business logic (shared)
        ├── models/employeeModel.js     # in-memory store (shared)
        ├── middleware/                 # validation + error handling
        └── utils/                      # validation rules, HttpError
```
Request flow: route → controller → service (validation/business rules) → model (storage). The plain Node server calls the same service layer directly, so both servers behave identically.

## Database Design
No database yet. The model layer (`src/models/employeeModel.js`) keeps employees in an in-memory array with this shape — the same fields a future SQL table would have:
| Field | Type | Notes |
|---|---|---|
| id | number | auto-increment primary key |
| name | string | min 3 characters |
| email | string | unique |
| department | string | Engineering / HR / Finance / Marketing / Sales / Operations |
| role | string | required |
| salary | number | monthly, must be positive |
| joiningDate | string | `YYYY-MM-DD` |

Data resets when the server restarts. Swapping in MySQL/PostgreSQL/MongoDB later only changes the model layer.

## API Documentation
Base URL: `http://localhost:4000`. All responses are JSON: `{ "success": true, "data": ... }` or `{ "success": false, "message": "..." }`.

| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/api/health` | Health check | 200 `{success, status:"ok"}` | — |
| GET | `/api/employees` | List employees; optional `?search=` and `?department=` filters | 200 `{success, count, data[]}` | — |
| GET | `/api/employees/:id` | Get one employee | 200 `{success, data}` | 404 |
| POST | `/api/employees` | Create employee (JSON body, all fields except `id`) | 201 `{success, data}` | 400 validation, 409 duplicate email |
| PUT | `/api/employees/:id` | Replace an employee (JSON body, all fields except `id`) | 200 `{success, data}` | 400, 404, 409 |
| DELETE | `/api/employees/:id` | Delete an employee | 200 `{success, message}` | 404 |

Example:
```bash
curl -X POST http://localhost:4000/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Meera Joshi","email":"meera.joshi@example.com","department":"Engineering","role":"QA Engineer","salary":78000,"joiningDate":"2022-11-21"}'
```

## Installation
```bash
# API (plain Node version): nothing to install
# API (Express version):
cd node-api && npm install
# Front end:
cd nextjs-app && npm install
```

## Environment Variables
- `node-api/.env.example` — `PORT` (default `4000`)
- `nextjs-app/.env.example` — copy to `.env.local`; `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:4000`)

## How to Run
```bash
# 1. Start the API (either version)
cd node-api
node server.js            # zero-dependency, no install needed
# or: npm install && npm run start:express

# 2. Start the front end (new terminal)
cd nextjs-app
npm install
npm run dev               # http://localhost:3000
npm run build && npm start  # production build
```

## Screenshots
None — the Next.js app is source-only in this environment; the API was verified with `curl` instead.

## Challenges Faced
- Testing an Express-style API without installing dependencies.
- Keeping validation identical across two server implementations.
- Front end should not crash when the API is not running.

## Solutions
- Implemented `server.js` with plain `node:http` mirroring the Express routes, both calling one shared service/model/validation layer.
- `lib/api.ts` falls back to seed data when the API is unreachable, so pages still render.

## Future Improvements
- Replace the in-memory model with MySQL/PostgreSQL (Prisma) or MongoDB
- Edit/delete actions in the Next.js UI, authentication, pagination
- API tests and request logging
