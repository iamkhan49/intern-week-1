// Business logic layer, shared by the plain Node server and Express app.
const employeeModel = require("../models/employeeModel");
const { HttpError } = require("../utils/httpError");
const { validateEmployeeInput } = require("../utils/validation");

function listEmployees({ search = "", department = "" } = {}) {
  const query = String(search).trim().toLowerCase();
  return employeeModel.findAll().filter((employee) => {
    const matchesSearch =
      !query ||
      [employee.name, employee.role, employee.email].some((field) =>
        field.toLowerCase().includes(query)
      );
    const matchesDepartment = !department || employee.department === department;
    return matchesSearch && matchesDepartment;
  });
}

function getEmployee(id) {
  const employee = employeeModel.findById(id);
  if (!employee) throw new HttpError(404, `Employee ${id} not found`);
  return employee;
}

function assertValidAndUnique(body, editingId = null) {
  const { errors, value } = validateEmployeeInput(body);
  if (errors.length > 0) throw new HttpError(400, errors.join("; "));
  const existing = employeeModel.findByEmail(value.email);
  if (existing && existing.id !== editingId)
    throw new HttpError(409, "An employee with this email already exists");
  return value;
}

function createEmployee(body) {
  return employeeModel.create(assertValidAndUnique(body));
}

function updateEmployee(id, body) {
  getEmployee(id); // throws 404 if missing
  return employeeModel.update(id, assertValidAndUnique(body, id));
}

function deleteEmployee(id) {
  if (!employeeModel.remove(id)) throw new HttpError(404, `Employee ${id} not found`);
}

module.exports = { listEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee };
