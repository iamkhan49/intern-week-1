import { formatSalary } from "../services/employeeService";
import type { Employee } from "../types";

interface EmployeeDetailsProps {
  employee: Employee;
  onClose: () => void;
}

export default function EmployeeDetails({ employee, onClose }: EmployeeDetailsProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{employee.name}</h2>
        <dl className="details-list">
          <dt>ID</dt><dd>{employee.id}</dd>
          <dt>Email</dt><dd>{employee.email}</dd>
          <dt>Department</dt><dd>{employee.department}</dd>
          <dt>Role</dt><dd>{employee.role}</dd>
          <dt>Salary</dt><dd>{formatSalary(employee.salary)} / month</dd>
          <dt>Joining date</dt><dd>{employee.joiningDate}</dd>
        </dl>
        <button className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
