// Day 5 - Promises and async/await
// Run: node 03-promises-async.js

// Simulate an API call that resolves after a short delay
function fetchEmployees() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Aarav Sharma", department: "Engineering" },
        { id: 2, name: "Priya Nair", department: "HR" },
      ]);
    }, 100);
  });
}

function fetchEmployeeById(id) {
  return fetchEmployees().then((employees) => {
    const employee = employees.find((e) => e.id === id);
    if (!employee) throw new Error(`Employee ${id} not found`);
    return employee;
  });
}

async function main() {
  // async/await reads like synchronous code; try/catch handles rejection
  try {
    const employees = await fetchEmployees();
    console.log("Fetched:", employees.map((e) => e.name));

    const one = await fetchEmployeeById(2);
    console.log("Employee #2:", one.name);

    await fetchEmployeeById(99); // rejects -> caught below
  } catch (error) {
    console.log("Caught error:", error.message);
  }

  // Promise.all runs independent promises in parallel
  const [first, second] = await Promise.all([
    fetchEmployeeById(1),
    fetchEmployeeById(2),
  ]);
  console.log("Parallel fetch:", first.name, "+", second.name);
}

main();
