// Validation shared by the plain Node server and the Express version.
const DEPARTMENTS = ["Engineering", "HR", "Finance", "Marketing", "Sales", "Operations"];

/**
 * Returns { errors, value }. value is the cleaned employee input and is
 * only safe to use when errors is empty.
 */
function validateEmployeeInput(body) {
  const errors = [];
  const input = body && typeof body === "object" ? body : {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const department = typeof input.department === "string" ? input.department.trim() : "";
  const role = typeof input.role === "string" ? input.role.trim() : "";
  const salary = Number(input.salary);
  const joiningDate = typeof input.joiningDate === "string" ? input.joiningDate.trim() : "";

  if (name.length < 3) errors.push("name must be at least 3 characters");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("email must be a valid email address");
  if (!DEPARTMENTS.includes(department))
    errors.push(`department must be one of: ${DEPARTMENTS.join(", ")}`);
  if (!role) errors.push("role is required");
  if (!Number.isFinite(salary) || salary <= 0) errors.push("salary must be a positive number");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(joiningDate) || Number.isNaN(Date.parse(joiningDate)))
    errors.push("joiningDate must be a valid date in YYYY-MM-DD format");

  return { errors, value: { name, email, department, role, salary, joiningDate } };
}

module.exports = { DEPARTMENTS, validateEmployeeInput };
