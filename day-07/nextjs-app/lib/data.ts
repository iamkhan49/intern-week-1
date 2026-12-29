export type Department =
  | "Engineering"
  | "HR"
  | "Finance"
  | "Marketing"
  | "Sales"
  | "Operations";

export const DEPARTMENTS: Department[] = [
  "Engineering",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
  "Operations",
];

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: Department;
  role: string;
  salary: number;
  joiningDate: string;
}

export type EmployeeInput = Omit<Employee, "id">;

/** Seed data used when the Node API is not reachable. */
export const seedEmployees: Employee[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", department: "Engineering", role: "Software Engineer", salary: 85000, joiningDate: "2023-04-10" },
  { id: 2, name: "Priya Nair", email: "priya.nair@example.com", department: "HR", role: "HR Executive", salary: 62000, joiningDate: "2022-08-01" },
  { id: 3, name: "Rohan Mehta", email: "rohan.mehta@example.com", department: "Engineering", role: "Senior Engineer", salary: 115000, joiningDate: "2021-01-18" },
  { id: 4, name: "Sneha Patil", email: "sneha.patil@example.com", department: "Finance", role: "Accountant", salary: 71000, joiningDate: "2023-09-04" },
];

export const formatSalary = (value: number): string =>
  "₹" + value.toLocaleString("en-IN");
