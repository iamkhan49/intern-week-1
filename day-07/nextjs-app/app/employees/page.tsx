import Link from "next/link";
import EmployeeCard from "../../components/EmployeeCard";
import { getEmployees } from "../../lib/api";

// Server Component listing every employee from the API (or seed fallback).
export default async function EmployeesPage() {
  const employees = await getEmployees();

  return (
    <>
      <h1>Employees</h1>
      <p className="muted">{employees.length} employees</p>
      {employees.length === 0 ? (
        <p>No employees yet. <Link href="/employees/create">Add the first one</Link>.</p>
      ) : (
        <section className="employee-grid">
          {employees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </section>
      )}
    </>
  );
}
