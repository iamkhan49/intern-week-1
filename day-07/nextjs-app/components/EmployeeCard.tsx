import Link from "next/link";
import { formatSalary } from "../lib/data";
import type { Employee } from "../lib/data";

export default function EmployeeCard({ employee }: { employee: Employee }) {
  return (
    <article className="employee-card">
      <h3>{employee.name}</h3>
      <p className="role">{employee.role}</p>
      <span className="badge">{employee.department}</span>
      <p className="salary">{formatSalary(employee.salary)} / month</p>
      <Link className="btn" href={`/employees/${employee.id}`}>
        View Details
      </Link>
    </article>
  );
}
