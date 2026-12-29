import { DEPARTMENTS } from "../types";
import type { Department, SortOption } from "../types";

interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  department: Department | "All";
  onDepartmentChange: (value: Department | "All") => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
}

export default function SearchBar({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  sort,
  onSortChange,
}: SearchBarProps) {
  return (
    <section className="controls" aria-label="Search and filter">
      <input
        type="search"
        placeholder="Search by name, role or email…"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <select
        aria-label="Filter by department"
        value={department}
        onChange={(event) => onDepartmentChange(event.target.value as Department | "All")}
      >
        <option value="All">All Departments</option>
        {DEPARTMENTS.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
      <select
        aria-label="Sort employees"
        value={sort}
        onChange={(event) => onSortChange(event.target.value as SortOption)}
      >
        <option value="name-asc">Name (A–Z)</option>
        <option value="name-desc">Name (Z–A)</option>
        <option value="salary-desc">Salary (high → low)</option>
        <option value="salary-asc">Salary (low → high)</option>
        <option value="joining-asc">Joining date (oldest)</option>
        <option value="joining-desc">Joining date (newest)</option>
      </select>
    </section>
  );
}
