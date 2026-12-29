// Express controllers: translate HTTP requests into service calls.
const employeeService = require("../services/employeeService");

function listEmployees(req, res) {
  const data = employeeService.listEmployees({
    search: req.query.search || "",
    department: req.query.department || "",
  });
  res.status(200).json({ success: true, count: data.length, data });
}

function getEmployee(req, res) {
  const data = employeeService.getEmployee(Number(req.params.id));
  res.status(200).json({ success: true, data });
}

function createEmployee(req, res) {
  const data = employeeService.createEmployee(req.body);
  res.status(201).json({ success: true, data });
}

function updateEmployee(req, res) {
  const data = employeeService.updateEmployee(Number(req.params.id), req.body);
  res.status(200).json({ success: true, data });
}

function deleteEmployee(req, res) {
  employeeService.deleteEmployee(Number(req.params.id));
  res.status(200).json({ success: true, message: "Employee deleted" });
}

module.exports = { listEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee };
