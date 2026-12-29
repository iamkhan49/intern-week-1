import { useState } from "react";
import EmployeeDetails from "./components/EmployeeDetails";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import SearchBar from "./components/SearchBar";
import StatsCards from "./components/StatsCards";
import { useEmployees } from "./hooks/useEmployees";
import type { Employee, EmployeeInput } from "./types";

export default function App() {
  const {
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
  } = useEmployees();

  const [detailsEmployee, setDetailsEmployee] = useState<Employee | null>(null);
  // formState: undefined = closed, null = add new, Employee = edit that employee
  const [formState, setFormState] = useState<Employee | null | undefined>(undefined);

  function handleSave(input: EmployeeInput) {
    if (formState) updateEmployee(formState.id, input);
    else addEmployee(input);
    setFormState(undefined);
  }

  function handleDelete(employee: Employee) {
    if (window.confirm(`Delete ${employee.name}?`)) deleteEmployee(employee.id);
  }

  return (
    <>
      <header className="site-header">
        <div>
          <h1>Employee Dashboard</h1>
          <p>Day 6 · React + TypeScript (Vite)</p>
        </div>
        <button className="btn btn-primary" onClick={() => setFormState(null)}>
          + Add Employee
        </button>
      </header>

      <main>
        <StatsCards stats={stats} />
        <SearchBar
          search={search}
          onSearchChange={setSearch}
          department={department}
          onDepartmentChange={setDepartment}
          sort={sort}
          onSortChange={setSort}
        />
        {loading && <p className="empty-state">Loading employees…</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        {!loading && !error && (
          <>
            <p className="result-count">
              Showing {visibleEmployees.length} of {employees.length} employees
            </p>
            <EmployeeList
              employees={visibleEmployees}
              onDetails={setDetailsEmployee}
              onEdit={setFormState}
              onDelete={handleDelete}
            />
          </>
        )}
      </main>

      <footer>Sample data only · Changes are kept in memory for this session</footer>

      {detailsEmployee && (
        <EmployeeDetails employee={detailsEmployee} onClose={() => setDetailsEmployee(null)} />
      )}
      {formState !== undefined && (
        <EmployeeForm
          initial={formState}
          employees={employees}
          onSave={handleSave}
          onCancel={() => setFormState(undefined)}
        />
      )}
    </>
  );
}
