import Link from "next/link";
import { notFound } from "next/navigation";
import { getEmployee } from "../../../lib/api";
import { formatSalary } from "../../../lib/data";

interface EmployeeDetailsPageProps {
  params: { id: string };
}

// Dynamic route: /employees/1, /employees/2, ...
export default async function EmployeeDetailsPage({ params }: EmployeeDetailsPageProps) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) notFound();

  const employee = await getEmployee(id);
  if (!employee) notFound();

  return (
    <>
      <p><Link href="/employees">← Back to employees</Link></p>
      <h1>{employee.name}</h1>
      <dl className="details-list">
        <dt>ID</dt><dd>{employee.id}</dd>
        <dt>Email</dt><dd>{employee.email}</dd>
        <dt>Department</dt><dd>{employee.department}</dd>
        <dt>Role</dt><dd>{employee.role}</dd>
        <dt>Salary</dt><dd>{formatSalary(employee.salary)} / month</dd>
        <dt>Joining date</dt><dd>{employee.joiningDate}</dd>
      </dl>
    </>
  );
}
