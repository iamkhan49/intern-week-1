// Day 5 - Closures: a function that remembers variables from its outer scope
// Run: node 02-closures.js

// Example 1: a private counter (count cannot be changed from outside)
function createCounter(start = 0) {
  let count = start;
  return {
    increment() {
      count += 1;
      return count;
    },
    value() {
      return count;
    },
  };
}

const employeeIdCounter = createCounter(100);
console.log("Next employee id:", employeeIdCounter.increment()); // 101
console.log("Next employee id:", employeeIdCounter.increment()); // 102

// Example 2: a function factory - make a salary filter for any threshold
function makeSalaryFilter(minimumSalary) {
  return (employee) => employee.salary >= minimumSalary;
}

const employees = [
  { name: "Aarav Sharma", salary: 85000 },
  { name: "Priya Nair", salary: 62000 },
  { name: "Rohan Mehta", salary: 92000 },
];

const wellPaid = employees.filter(makeSalaryFilter(80000));
console.log("Earning 80000+:", wellPaid.map((e) => e.name));

// Example 3: closure as simple private state for a department budget
function createBudget(department, limit) {
  let spent = 0;
  return {
    spend(amount) {
      if (spent + amount > limit) return `${department}: over budget`;
      spent += amount;
      return `${department}: spent ${spent} of ${limit}`;
    },
  };
}

const engineeringBudget = createBudget("Engineering", 100000);
console.log(engineeringBudget.spend(40000));
console.log(engineeringBudget.spend(70000));
