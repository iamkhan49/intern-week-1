// Day 6 - TypeScript: generics and type guards

interface HasId {
  id: number;
}

// Generic function: works for any array whose items have an id
function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

// Generic API response wrapper, reused across endpoints
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

interface EmployeeSummary {
  id: number;
  name: string;
  salary: number;
}

const response: ApiResponse<EmployeeSummary[]> = {
  success: true,
  data: [
    { id: 1, name: "Aarav Sharma", salary: 85000 },
    { id: 2, name: "Priya Nair", salary: 62000 },
  ],
};

console.log(findById(response.data, 2)?.name);

// Type guard: narrows an unknown value to EmployeeSummary at runtime
function isEmployeeSummary(value: unknown): value is EmployeeSummary {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "number" &&
    typeof candidate.name === "string" &&
    typeof candidate.salary === "number"
  );
}

const unknownData: unknown = JSON.parse('{"id":3,"name":"Rohan Mehta","salary":115000}');
if (isEmployeeSummary(unknownData)) {
  // Inside this block TypeScript knows unknownData is EmployeeSummary
  console.log("Guard passed:", unknownData.name, unknownData.salary);
}

// Discriminated union: each variant has a literal "kind" tag
type Result =
  | { kind: "success"; employee: EmployeeSummary }
  | { kind: "error"; message: string };

function handleResult(result: Result): string {
  switch (result.kind) {
    case "success":
      return `Loaded ${result.employee.name}`;
    case "error":
      return `Failed: ${result.message}`;
  }
}

console.log(handleResult({ kind: "error", message: "Not found" }));

export { ApiResponse, EmployeeSummary, Result, findById, isEmployeeSummary };
