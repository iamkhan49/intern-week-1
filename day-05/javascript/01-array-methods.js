// Day 5 - Array methods: map, filter, reduce, find, sort
// Run: node 01-array-methods.js

const employees = [
  { id: 1, name: "Aarav Sharma", department: "Engineering", salary: 85000 },
  { id: 2, name: "Priya Nair", department: "HR", salary: 62000 },
  { id: 3, name: "Rohan Mehta", department: "Engineering", salary: 92000 },
  { id: 4, name: "Sneha Patil", department: "Finance", salary: 71000 },
];

// map: transform each item into a new array
const names = employees.map((employee) => employee.name);
console.log("Names:", names);

// filter: keep only items that pass a test
const engineers = employees.filter((e) => e.department === "Engineering");
console.log("Engineers:", engineers.map((e) => e.name));

// reduce: combine all items into one value (total / average salary)
const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);
console.log("Total salary:", totalSalary);
console.log("Average salary:", Math.round(totalSalary / employees.length));

// reduce: group employees by department
const countByDepartment = employees.reduce((counts, e) => {
  counts[e.department] = (counts[e.department] || 0) + 1;
  return counts;
}, {});
console.log("Count by department:", countByDepartment);

// find + sort (copy first so the original array is not mutated)
console.log("Employee #3:", employees.find((e) => e.id === 3).name);
const bySalaryDesc = [...employees].sort((a, b) => b.salary - a.salary);
console.log("Highest paid:", bySalaryDesc[0].name, bySalaryDesc[0].salary);
