import { seedEmployees } from "../data/employees";
import type { Employee, EmployeeInput, EmployeeStats } from "../types";

/**
 * Service layer: all data access lives here so components stay focused on UI.
 * Today it returns seed data; swapping in fetch() calls to the Day 7 API
 * would only change this file.
 */
export async function fetchEmployees(): Promise<Employee[]> {
  // Simulate network latency so loading states are visible.
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...seedEmployees];
}

export function validateEmployee(
  input: EmployeeInput,
  employees: Employee[],
  editingId: number | null
): string {
  if (input.name.trim().length < 3) return "Name must be at least 3 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return "Enter a valid email address.";
  const duplicate = employees.some(
    (e) => e.email.toLowerCase() === input.email.toLowerCase() && e.id !== editingId
  );
  if (duplicate) return "Another employee already uses this email.";
  if (!input.role.trim()) return "Role is required.";
  if (!Number.isFinite(input.salary) || input.salary <= 0)
    return "Salary must be a positive number.";
  if (!input.joiningDate) return "Joining date is required.";
  return "";
}

export function calculateStats(employees: Employee[]): EmployeeStats {
  const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);
  return {
    total: employees.length,
    averageSalary: employees.length ? Math.round(totalPayroll / employees.length) : 0,
    departmentCount: new Set(employees.map((e) => e.department)).size,
    totalPayroll,
  };
}

export const formatSalary = (value: number): string =>
  "₹" + value.toLocaleString("en-IN");
