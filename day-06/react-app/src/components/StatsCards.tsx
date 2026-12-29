import { formatSalary } from "../services/employeeService";
import type { EmployeeStats } from "../types";

export default function StatsCards({ stats }: { stats: EmployeeStats }) {
  const cards = [
    { label: "Total Employees", value: String(stats.total) },
    { label: "Average Salary", value: formatSalary(stats.averageSalary) },
    { label: "Departments", value: String(stats.departmentCount) },
    { label: "Total Payroll", value: formatSalary(stats.totalPayroll) },
  ];
  return (
    <section className="stats" aria-label="Statistics">
      {cards.map((card) => (
        <article className="stat-card" key={card.label}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  );
}
