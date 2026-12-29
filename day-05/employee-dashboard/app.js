// Day 5 - Employee Dashboard (vanilla JavaScript, no libraries)
// Data is loaded with fetch() from employees.json (relative path, so it works
// on GitHub Pages). If fetch fails - e.g. opening index.html via file://,
// where browsers block local fetch - an inline copy of the same sample data
// is used as a fallback.
"use strict";

const FALLBACK_EMPLOYEES = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", department: "Engineering", role: "Software Engineer", salary: 85000, joiningDate: "2023-04-10" },
  { id: 2, name: "Priya Nair", email: "priya.nair@example.com", department: "HR", role: "HR Executive", salary: 62000, joiningDate: "2022-08-01" },
  { id: 3, name: "Rohan Mehta", email: "rohan.mehta@example.com", department: "Engineering", role: "Senior Engineer", salary: 115000, joiningDate: "2021-01-18" },
  { id: 4, name: "Sneha Patil", email: "sneha.patil@example.com", department: "Finance", role: "Accountant", salary: 71000, joiningDate: "2023-09-04" },
  { id: 5, name: "Kiran Desai", email: "kiran.desai@example.com", department: "Marketing", role: "Content Strategist", salary: 58000, joiningDate: "2024-02-12" },
  { id: 6, name: "Meera Joshi", email: "meera.joshi@example.com", department: "Engineering", role: "QA Engineer", salary: 78000, joiningDate: "2022-11-21" },
  { id: 7, name: "Vikram Singh", email: "vikram.singh@example.com", department: "Sales", role: "Sales Manager", salary: 96000, joiningDate: "2020-06-15" },
  { id: 8, name: "Anita Rao", email: "anita.rao@example.com", department: "Finance", role: "Finance Analyst", salary: 88000, joiningDate: "2023-03-27" },
];

let employees = [];

const els = {
  grid: document.getElementById("employeeGrid"),
  empty: document.getElementById("emptyState"),
  resultCount: document.getElementById("resultCount"),
  search: document.getElementById("searchInput"),
  department: document.getElementById("departmentFilter"),
  sort: document.getElementById("sortSelect"),
  detailsDialog: document.getElementById("detailsDialog"),
  detailsContent: document.getElementById("detailsContent"),
  formDialog: document.getElementById("formDialog"),
  form: document.getElementById("employeeForm"),
  formTitle: document.getElementById("formTitle"),
  formError: document.getElementById("formError"),
};

const formatSalary = (value) => "₹" + Number(value).toLocaleString("en-IN");
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

async function loadEmployees() {
  try {
    const response = await fetch("employees.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    employees = await response.json();
  } catch (error) {
    console.warn("Could not fetch employees.json, using inline fallback:", error.message);
    employees = [...FALLBACK_EMPLOYEES];
  }
  buildDepartmentOptions();
  render();
}

function buildDepartmentOptions() {
  const departments = [...new Set(employees.map((e) => e.department))].sort();
  const current = els.department.value;
  els.department.innerHTML =
    '<option value="All">All Departments</option>' +
    departments.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
  els.department.value = departments.includes(current) ? current : "All";
}

function getVisibleEmployees() {
  const query = els.search.value.trim().toLowerCase();
  const department = els.department.value;

  const filtered = employees.filter((employee) => {
    const matchesSearch =
      !query ||
      [employee.name, employee.role, employee.email].some((field) =>
        field.toLowerCase().includes(query)
      );
    const matchesDepartment = department === "All" || employee.department === department;
    return matchesSearch && matchesDepartment;
  });

  const sorters = {
    "name-asc": (a, b) => a.name.localeCompare(b.name),
    "name-desc": (a, b) => b.name.localeCompare(a.name),
    "salary-desc": (a, b) => b.salary - a.salary,
    "salary-asc": (a, b) => a.salary - b.salary,
    "joining-asc": (a, b) => a.joiningDate.localeCompare(b.joiningDate),
    "joining-desc": (a, b) => b.joiningDate.localeCompare(a.joiningDate),
  };
  return [...filtered].sort(sorters[els.sort.value]);
}

function renderStats() {
  const totalPayroll = employees.reduce((sum, e) => sum + Number(e.salary), 0);
  document.getElementById("statTotal").textContent = employees.length;
  document.getElementById("statAverage").textContent =
    employees.length ? formatSalary(Math.round(totalPayroll / employees.length)) : "₹0";
  document.getElementById("statDepartments").textContent =
    new Set(employees.map((e) => e.department)).size;
  document.getElementById("statPayroll").textContent = formatSalary(totalPayroll);
}

function render() {
  renderStats();
  const visible = getVisibleEmployees();
  els.resultCount.textContent = `Showing ${visible.length} of ${employees.length} employees`;
  els.empty.hidden = visible.length > 0;
  els.grid.innerHTML = visible
    .map(
      (e) => `
      <article class="employee-card">
        <h3>${escapeHtml(e.name)}</h3>
        <p class="role">${escapeHtml(e.role)}</p>
        <span class="badge">${escapeHtml(e.department)}</span>
        <p class="salary">${formatSalary(e.salary)} / month</p>
        <div class="card-actions">
          <button class="btn" data-action="details" data-id="${e.id}">Details</button>
          <button class="btn" data-action="edit" data-id="${e.id}">Edit</button>
          <button class="btn btn-danger" data-action="delete" data-id="${e.id}">Delete</button>
        </div>
      </article>`
    )
    .join("");
}

function showDetails(employee) {
  els.detailsContent.innerHTML = `
    <h2>${escapeHtml(employee.name)}</h2>
    <dl class="details-list">
      <dt>ID</dt><dd>${employee.id}</dd>
      <dt>Email</dt><dd>${escapeHtml(employee.email)}</dd>
      <dt>Department</dt><dd>${escapeHtml(employee.department)}</dd>
      <dt>Role</dt><dd>${escapeHtml(employee.role)}</dd>
      <dt>Salary</dt><dd>${formatSalary(employee.salary)} / month</dd>
      <dt>Joining date</dt><dd>${escapeHtml(employee.joiningDate)}</dd>
    </dl>`;
  els.detailsDialog.showModal();
}

function openForm(employee = null) {
  els.form.reset();
  els.formError.textContent = "";
  els.formTitle.textContent = employee ? "Edit Employee" : "Add Employee";
  document.getElementById("fieldId").value = employee ? employee.id : "";
  if (employee) {
    document.getElementById("fieldName").value = employee.name;
    document.getElementById("fieldEmail").value = employee.email;
    document.getElementById("fieldDepartment").value = employee.department;
    document.getElementById("fieldRole").value = employee.role;
    document.getElementById("fieldSalary").value = employee.salary;
    document.getElementById("fieldJoiningDate").value = employee.joiningDate;
  }
  els.formDialog.showModal();
}

function validateEmployee(data, editingId) {
  if (data.name.length < 3) return "Name must be at least 3 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Enter a valid email address.";
  const duplicate = employees.some(
    (e) => e.email.toLowerCase() === data.email.toLowerCase() && e.id !== editingId
  );
  if (duplicate) return "Another employee already uses this email.";
  if (!data.department) return "Select a department.";
  if (!data.role) return "Role is required.";
  if (!Number.isFinite(data.salary) || data.salary <= 0) return "Salary must be a positive number.";
  if (!data.joiningDate) return "Joining date is required.";
  return "";
}

function handleFormSubmit(event) {
  event.preventDefault();
  const idValue = document.getElementById("fieldId").value;
  const editingId = idValue ? Number(idValue) : null;
  const data = {
    name: document.getElementById("fieldName").value.trim(),
    email: document.getElementById("fieldEmail").value.trim(),
    department: document.getElementById("fieldDepartment").value,
    role: document.getElementById("fieldRole").value.trim(),
    salary: Number(document.getElementById("fieldSalary").value),
    joiningDate: document.getElementById("fieldJoiningDate").value,
  };

  const error = validateEmployee(data, editingId);
  if (error) {
    els.formError.textContent = error;
    return;
  }

  if (editingId) {
    employees = employees.map((e) => (e.id === editingId ? { ...e, ...data } : e));
  } else {
    const nextId = employees.reduce((max, e) => Math.max(max, e.id), 0) + 1;
    employees = [...employees, { id: nextId, ...data }];
  }
  buildDepartmentOptions();
  render();
  els.formDialog.close();
}

// Event wiring
els.search.addEventListener("input", render);
els.department.addEventListener("change", render);
els.sort.addEventListener("change", render);
document.getElementById("addEmployeeBtn").addEventListener("click", () => openForm());
els.form.addEventListener("submit", handleFormSubmit);
document.querySelectorAll("[data-close]").forEach((button) =>
  button.addEventListener("click", () => button.closest("dialog").close())
);
els.grid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const employee = employees.find((e) => e.id === Number(button.dataset.id));
  if (!employee) return;
  if (button.dataset.action === "details") showDetails(employee);
  if (button.dataset.action === "edit") openForm(employee);
  if (button.dataset.action === "delete" && confirm(`Delete ${employee.name}?`)) {
    employees = employees.filter((e) => e.id !== employee.id);
    buildDepartmentOptions();
    render();
  }
});

loadEmployees();
