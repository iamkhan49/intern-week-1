import { useState } from "react";
import type { FormEvent } from "react";
import { validateEmployee } from "../services/employeeService";
import { DEPARTMENTS } from "../types";
import type { Department, Employee, EmployeeInput } from "../types";

interface EmployeeFormProps {
  /** Employee being edited, or null when adding a new one. */
  initial: Employee | null;
  employees: Employee[];
  onSave: (input: EmployeeInput) => void;
  onCancel: () => void;
}

const emptyForm: EmployeeInput = {
  name: "",
  email: "",
  department: "Engineering",
  role: "",
  salary: 0,
  joiningDate: "",
};

export default function EmployeeForm({
  initial,
  employees,
  onSave,
  onCancel,
}: EmployeeFormProps) {
  const [form, setForm] = useState<EmployeeInput>(
    initial
      ? {
          name: initial.name,
          email: initial.email,
          department: initial.department,
          role: initial.role,
          salary: initial.salary,
          joiningDate: initial.joiningDate,
        }
      : emptyForm
  );
  const [error, setError] = useState("");

  function update<K extends keyof EmployeeInput>(field: K, value: EmployeeInput[K]) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validationError = validateEmployee(form, employees, initial?.id ?? null);
    if (validationError) {
      setError(validationError);
      return;
    }
    onSave({ ...form, name: form.name.trim(), email: form.email.trim(), role: form.role.trim() });
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <form className="modal" onSubmit={handleSubmit} noValidate>
        <h2>{initial ? "Edit Employee" : "Add Employee"}</h2>
        <label>
          Full name *
          <input value={form.name} onChange={(e) => update("name", e.target.value)} required />
        </label>
        <label>
          Email *
          <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
        </label>
        <label>
          Department *
          <select
            value={form.department}
            onChange={(e) => update("department", e.target.value as Department)}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </label>
        <label>
          Role *
          <input value={form.role} onChange={(e) => update("role", e.target.value)} required />
        </label>
        <label>
          Monthly salary (₹) *
          <input
            type="number"
            min="1"
            value={form.salary || ""}
            onChange={(e) => update("salary", Number(e.target.value))}
            required
          />
        </label>
        <label>
          Joining date *
          <input
            type="date"
            value={form.joiningDate}
            onChange={(e) => update("joiningDate", e.target.value)}
            required
          />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button className="btn" type="button" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" type="submit">Save Employee</button>
        </div>
      </form>
    </div>
  );
}
