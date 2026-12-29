import Link from "next/link";
import { getEmployees } from "../lib/api";
import { formatSalary } from "../lib/data";

// Server Component: data is fetched on the server before rendering.
export default async function HomePage() {
  const employees = await getEmployees();
  const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);
  const averageSalary = employees.length
    ? Math.round(totalPayroll / employees.length)
    : 0;
  const departmentCount = new Set(employees.map((e) => e.department)).size;

  return (
    <>
      <h1>Employee Dashboard</h1>
      <p className="muted">
        Day 7 · Next.js App Router front end talking to the Node API in
        the <code>node-api</code> folder.
      </p>
      <section className="stats" aria-label="Statistics">
        <article className="stat-card"><span>Total Employees</span><strong>{employees.length}</strong></article>
        <article className="stat-card"><span>Average Salary</span><strong>{formatSalary(averageSalary)}</strong></article>
        <article className="stat-card"><span>Departments</span><strong>{departmentCount}</strong></article>
        <article className="stat-card"><span>Total Payroll</span><strong>{formatSalary(totalPayroll)}</strong></article>
      </section>
      <p>
        <Link className="btn btn-primary" href="/employees">View Employees</Link>{" "}
        <Link className="btn" href="/employees/create">Add Employee</Link>
      </p>
    </>
  );
}
