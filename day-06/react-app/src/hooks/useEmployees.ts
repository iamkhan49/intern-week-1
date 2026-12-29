import { useEffect, useMemo, useState } from "react";
import { calculateStats, fetchEmployees } from "../services/employeeService";
import type { Department, Employee, EmployeeInput, SortOption } from "../types";

/**
 * Custom hook holding all employee state and derived data.
 * App/components only render what this hook returns.
 */
export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState<Department | "All">("All");
  const [sort, setSort] = useState<SortOption>("name-asc");

  useEffect(() => {
    let cancelled = false;
    fetchEmployees()
      .then((data) => {
        if (!cancelled) setEmployees(data);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load employees.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = employees.filter((employee) => {
      const matchesSearch =
        !query ||
        [employee.name, employee.role, employee.email].some((field) =>
          field.toLowerCase().includes(query)
        );
      const matchesDepartment = department === "All" || employee.department === department;
      return matchesSearch && matchesDepartment;
    });

    const sorters: Record<SortOption, (a: Employee, b: Employee) => number> = {
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
      "salary-desc": (a, b) => b.salary - a.salary,
      "salary-asc": (a, b) => a.salary - b.salary,
      "joining-asc": (a, b) => a.joiningDate.localeCompare(b.joiningDate),
      "joining-desc": (a, b) => b.joiningDate.localeCompare(a.joiningDate),
    };
    return [...filtered].sort(sorters[sort]);
  }, [employees, search, department, sort]);

  const stats = useMemo(() => calculateStats(employees), [employees]);

  function addEmployee(input: EmployeeInput) {
    setEmployees((previous) => {
      const nextId = previous.reduce((max, e) => Math.max(max, e.id), 0) + 1;
      return [...previous, { id: nextId, ...input }];
    });
  }

  function updateEmployee(id: number, input: EmployeeInput) {
    setEmployees((previous) =>
      previous.map((e) => (e.id === id ? { ...e, ...input } : e))
    );
  }

  function deleteEmployee(id: number) {
    setEmployees((previous) => previous.filter((e) => e.id !== id));
  }

  return {
    employees,
    visibleEmployees,
    stats,
    loading,
    error,
    search,
    setSearch,
    department,
    setDepartment,
    sort,
    setSort,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };
}
