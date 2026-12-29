// In-memory employee store (the "model" layer).
// A real project would replace this with a database (MySQL/PostgreSQL/MongoDB)
// while keeping the same function signatures for the service layer.
let employees = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", department: "Engineering", role: "Software Engineer", salary: 85000, joiningDate: "2023-04-10" },
  { id: 2, name: "Priya Nair", email: "priya.nair@example.com", department: "HR", role: "HR Executive", salary: 62000, joiningDate: "2022-08-01" },
  { id: 3, name: "Rohan Mehta", email: "rohan.mehta@example.com", department: "Engineering", role: "Senior Engineer", salary: 115000, joiningDate: "2021-01-18" },
  { id: 4, name: "Sneha Patil", email: "sneha.patil@example.com", department: "Finance", role: "Accountant", salary: 71000, joiningDate: "2023-09-04" },
];
let nextId = employees.reduce((max, e) => Math.max(max, e.id), 0) + 1;

function findAll() {
  return [...employees];
}

function findById(id) {
  return employees.find((employee) => employee.id === id) || null;
}

function findByEmail(email) {
  return employees.find((e) => e.email.toLowerCase() === email.toLowerCase()) || null;
}

function create(data) {
  const employee = { id: nextId++, ...data };
  employees.push(employee);
  return employee;
}

function update(id, data) {
  const index = employees.findIndex((employee) => employee.id === id);
  if (index === -1) return null;
  employees[index] = { ...employees[index], ...data, id };
  return employees[index];
}

function remove(id) {
  const index = employees.findIndex((employee) => employee.id === id);
  if (index === -1) return false;
  employees.splice(index, 1);
  return true;
}

module.exports = { findAll, findById, findByEmail, create, update, remove };
