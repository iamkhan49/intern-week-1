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

/** Values collected by the add/edit form (id is assigned by the service). */
export type EmployeeInput = Omit<Employee, "id">;

export type SortOption =
  | "name-asc"
  | "name-desc"
  | "salary-desc"
  | "salary-asc"
  | "joining-asc"
  | "joining-desc";

export interface EmployeeStats {
  total: number;
  averageSalary: number;
  departmentCount: number;
  totalPayroll: number;
}
