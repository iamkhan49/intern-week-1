"use client";

// Client Component: needs useState + browser events for the form.
import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createEmployee } from "../../../lib/api";
import { DEPARTMENTS } from "../../../lib/data";
import type { Department, EmployeeInput } from "../../../lib/data";

const emptyForm: EmployeeInput = {
  name: "",
  email: "",
  department: "Engineering",
  role: "",
  salary: 0,
  joiningDate: "",
};

export default function CreateEmployeePage() {
  const router = useRouter();
  const [form, setForm] = useState<EmployeeInput>(emptyForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof EmployeeInput>(field: K, value: EmployeeInput[K]) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (form.name.trim().length < 3) return setError("Name must be at least 3 characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError("Enter a valid email address.");
    if (!form.role.trim()) return setError("Role is required.");
    if (!Number.isFinite(form.salary) || form.salary <= 0)
      return setError("Salary must be a positive number.");
    if (!form.joiningDate) return setError("Joining date is required.");

    setSubmitting(true);
    try {
      await createEmployee({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role.trim(),
      });
      router.push("/employees");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} (Is the node-api server running on port 4000?)`
          : "Could not create employee."
      );
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1>Add Employee</h1>
      <form className="form-card" onSubmit={handleSubmit} noValidate>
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
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Saving…" : "Save Employee"}
        </button>
      </form>
    </>
  );
}
