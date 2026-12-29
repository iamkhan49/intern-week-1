// Employee Management CLI — Day 1 practical assignment.
// Core logic is in a class so it can be tested without the terminal menu.
class EmployeeManager {
  constructor() { this.employees = []; this.nextId = 1; }
  add({ name, department, salary }) {
    if (!name || !department || !(salary >= 0)) throw new Error("name, department and a non-negative salary are required");
    const employee = { id: this.nextId++, name, department, salary: Number(salary) };
    this.employees.push(employee);
    return employee;
  }
  update(id, changes) {
    const employee = this.employees.find((e) => e.id === id);
    if (!employee) return null;
    Object.assign(employee, changes);
    if (changes.salary !== undefined) employee.salary = Number(changes.salary);
    return employee;
  }
  delete(id) {
    const before = this.employees.length;
    this.employees = this.employees.filter((e) => e.id !== id);
    return this.employees.length < before;
  }
  search(keyword) {
    const k = String(keyword).toLowerCase();
    return this.employees.filter((e) => e.name.toLowerCase().includes(k) || e.department.toLowerCase().includes(k));
  }
  list() { return [...this.employees]; }
  highestSalary() {
    return this.employees.length ? this.employees.reduce((a, b) => (b.salary > a.salary ? b : a)) : null;
  }
  averageSalary() {
    return this.employees.length
      ? this.employees.reduce((sum, e) => sum + e.salary, 0) / this.employees.length
      : 0;
  }
  byDepartment(department) {
    return this.employees.filter((e) => e.department.toLowerCase() === String(department).toLowerCase());
  }
}

if (require.main === module) {
  const readline = require("node:readline");
  const manager = new EmployeeManager();
  // Seed data so the demo shows something immediately.
  manager.add({ name: "Asha", department: "Engineering", salary: 60000 });
  manager.add({ name: "Rahul", department: "HR", salary: 45000 });
  manager.add({ name: "Sana", department: "Engineering", salary: 75000 });
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = (q) => new Promise((resolve) => rl.question(q, resolve));
  (async () => {
    console.log("Employee Management CLI\n1 List  2 Add  3 Search  4 Highest salary  5 Average salary  6 Department filter  7 Delete  0 Exit");
    while (true) {
      const choice = await ask("Choose: ");
      if (choice === "0") break;
      else if (choice === "1") console.table(manager.list());
      else if (choice === "2") {
        const name = await ask("Name: "); const department = await ask("Department: ");
        const salary = await ask("Salary: ");
        console.log("Added:", manager.add({ name, department, salary }));
      } else if (choice === "3") console.table(manager.search(await ask("Keyword: ")));
      else if (choice === "4") console.log(manager.highestSalary());
      else if (choice === "5") console.log("Average salary:", manager.averageSalary());
      else if (choice === "6") console.table(manager.byDepartment(await ask("Department: ")));
      else if (choice === "7") console.log(manager.delete(Number(await ask("Id to delete: "))) ? "Deleted" : "Not found");
      else console.log("Invalid choice");
    }
    rl.close();
  })();
}
module.exports = { EmployeeManager };
