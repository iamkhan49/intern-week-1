import { seedEmployees } from "./data";
import type { Employee, EmployeeInput } from "./data";

/**
 * API client for the Day 7 Node API. Server Components call these functions;
 * if the API is not running, seed data is returned so pages still render.
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

interface ApiListResponse {
  success: boolean;
  count: number;
  data: Employee[];
}

interface ApiItemResponse {
  success: boolean;
  data: Employee;
}

export async function getEmployees(): Promise<Employee[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/employees`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`API responded ${response.status}`);
    const json = (await response.json()) as ApiListResponse;
    return json.data;
  } catch {
    return seedEmployees;
  }
}

export async function getEmployee(id: number): Promise<Employee | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/employees/${id}`, {
      cache: "no-store",
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`API responded ${response.status}`);
    const json = (await response.json()) as ApiItemResponse;
    return json.data;
  } catch {
    return seedEmployees.find((employee) => employee.id === id) ?? null;
  }
}

export async function createEmployee(input: EmployeeInput): Promise<Employee> {
  const response = await fetch(`${API_BASE_URL}/api/employees`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const json = (await response.json()) as ApiItemResponse & { message?: string };
  if (!response.ok) throw new Error(json.message || "Could not create employee");
  return json.data;
}
