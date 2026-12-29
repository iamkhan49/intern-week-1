// Day 6 - TypeScript: basic types, interfaces, type aliases, unions, enums
// Compile (optional, needs TypeScript): npx tsc 01-types-and-interfaces.ts
// This file is source-only in this repo; it was not compiled here.

type Department = "Engineering" | "HR" | "Finance" | "Marketing" | "Sales";

enum EmploymentStatus {
  Active = "ACTIVE",
  OnLeave = "ON_LEAVE",
  Exited = "EXITED",
}

interface Employee {
  readonly id: number;
  name: string;
  email: string;
  department: Department;
  salary: number;
  status: EmploymentStatus;
  joiningDate: string;
  managerId?: number; // optional property
}

// Type alias for a value that can be one of several shapes (union)
type EmployeeId = number | string;

const employees: Employee[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", department: "Engineering", salary: 85000, status: EmploymentStatus.Active, joiningDate: "2023-04-10" },
  { id: 2, name: "Priya Nair", email: "priya.nair@example.com", department: "HR", salary: 62000, status: EmploymentStatus.OnLeave, joiningDate: "2022-08-01", managerId: 1 },
];

function findEmployee(id: EmployeeId): Employee | undefined {
  const numericId = typeof id === "string" ? Number(id) : id;
  return employees.find((employee) => employee.id === numericId);
}

function describeEmployee(employee: Employee): string {
  return `${employee.name} (${employee.department}) - ${employee.status}`;
}

console.log(findEmployee("2")?.name);
console.log(employees.map(describeEmployee));

export { Department, EmploymentStatus, Employee, employees, findEmployee };
