# Day 6 — TypeScript & React Employee Dashboard

## Project Overview
TypeScript fundamentals (interfaces, unions, enums, generics, type guards, classes) plus the Day 5 Employee Dashboard rebuilt as a React + TypeScript app with Vite-style project structure, reusable components and a custom hook.

> Honest status: the React app and TypeScript exercises are **source-only in this repo**. Dependencies were not installed here, so the app was not run or built in this environment. Follow the steps under "How to Run" to run it locally.

## Problem Statement
Rebuild the employee dashboard with a component-based UI and static typing, so the code is easier to maintain, reuse and catch errors in before runtime.

## Features
- Employee list, search (name/role/email), department filter, sorting
- Statistics cards: total employees, average salary, departments, total payroll
- Add, edit, delete and view-details flows with form validation (including duplicate-email check)
- Loading and error states (`useEffect` data fetch through a service layer)
- Reusable components: `EmployeeList`, `EmployeeForm`, `EmployeeDetails`, `StatsCards`, `SearchBar`
- Custom hook `useEmployees` holding state and derived (filtered/sorted) data with `useMemo`
- TypeScript exercises covering interfaces, type aliases, unions, enums, generics, type guards, discriminated unions and classes

## Technology Stack
- React 18, TypeScript 5, Vite 5 (see `react-app/package.json`)
- Plain CSS (no UI library)

## Architecture
```
day-06/
├── typescript/
│   ├── 01-types-and-interfaces.ts
│   ├── 02-generics-and-guards.ts
│   └── 03-classes.ts
└── react-app/
    ├── index.html
    ├── package.json / tsconfig.json / vite.config.ts
    └── src/
        ├── main.tsx                 # entry point
        ├── App.tsx                  # page composition + dialog state
        ├── types.ts                 # Employee, Department, SortOption, stats
        ├── data/employees.ts        # seed data
        ├── services/employeeService.ts  # fetch, validation, stats
        ├── hooks/useEmployees.ts    # state + search/filter/sort logic
        └── components/              # EmployeeList, EmployeeForm, ...
```
Data flows one way: `useEmployees` owns state → `App` passes props down → components call callbacks up. All data access goes through the service layer, so swapping seed data for the Day 7 API only changes `employeeService.ts`.

## Database Design
No database. Employees are typed objects held in React state, seeded from `src/data/employees.ts`:
```ts
interface Employee {
  id: number; name: string; email: string;
  department: Department; role: string;
  salary: number; joiningDate: string;
}
```
Changes reset on page reload.

## API Documentation
Not applicable — no backend on Day 6. `fetchEmployees()` in the service layer simulates an async API call over seed data.

## Installation
```bash
cd react-app
npm install
```

## Environment Variables
None required.

## How to Run
```bash
cd react-app
npm install     # install React, Vite, TypeScript
npm run dev     # start dev server (Vite prints the local URL, usually http://localhost:5173)
npm run build   # type-check (tsc) and create a production build in dist/
npm run preview # preview the production build
```
TypeScript exercises (optional, after installing TypeScript): `npx tsc typescript/01-types-and-interfaces.ts` and run the emitted JS with Node, or use `npx ts-node`.

## Screenshots
None — the app is source-only here and was not run in this environment.

## Challenges Faced
- Keeping component props fully typed without repeating type definitions.
- Separating state logic from presentation so components stay small.

## Solutions
- One shared `src/types.ts`; components import `Employee`, `EmployeeInput`, `SortOption` from it.
- A `useEmployees` custom hook owns fetching, filtering, sorting and CRUD; components only render props.

## Future Improvements
- Fetch from the Day 7 Node API instead of seed data
- React Router pages instead of dialogs
- Tests with Vitest + React Testing Library
