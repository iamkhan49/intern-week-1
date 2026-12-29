# API integration notes

The Angular app talks to a REST API through `FacilityService`
(`HttpClient` + RxJS `Observable`, `map`, `catchError`):

| Call | Endpoint | Used by |
|---|---|---|
| GET | `/api/facilities` | dashboard, list, detail, form |
| GET | `/api/inspections` | detail history, history page |
| POST | `/api/inspections` | inspection form |

- Base URL lives in `angular-app/src/environments/environment.ts`
  (`apiUrl: http://127.0.0.1:8000/api` = the Day 8 Laravel API; the Day 10
  Node API uses port 3000 and the same resource names).
- If the API is offline, `catchError` falls back to mock data in the service,
  so the UI still demos. `mock-api.json` shows the expected JSON shape
  (camelCase fields matching `facility.model.ts`; a Laravel API returning
  snake_case would need a `map` step in the service to rename fields).
- In production the API must send CORS headers allowing the Angular origin,
  and POSTs should carry an auth token (not implemented in this exercise).
