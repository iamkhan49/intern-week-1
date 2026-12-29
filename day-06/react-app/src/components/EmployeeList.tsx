import { formatSalary } from "../services/employeeService";
import type { Employee } from "../types";

interface EmployeeListProps {
  employees: Employee[];
  onDetails: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export default function EmployeeList({
  employees,
  onDetails,
  onEdit,
  onDelete,
}: EmployeeListProps) {
  if (employees.length === 0) {
    return <p className="empty-state">No employees match your search.</p>;
  }
  return (
    <section className="employee-grid">
      {employees.map((employee) => (
        <article className="employee-card" key={employee.id}>
          <h3>{employee.name}</h3>
          <p className="role">{employee.role}</p>
          <span className="badge">{employee.department}</span>
          <p className="salary">{formatSalary(employee.salary)} / month</p>
          <div className="card-actions">
            <button className="btn" onClick={() => onDetails(employee)}>Details</button>
            <button className="btn" onClick={() => onEdit(employee)}>Edit</button>
            <button className="btn btn-danger" onClick={() => onDelete(employee)}>Delete</button>
          </div>
        </article>
      ))}
    </section>
  );
}
