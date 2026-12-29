import type { Employee } from "../types";

/** Seed data. In a real app this would come from an API (see Day 7). */
export const seedEmployees: Employee[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", department: "Engineering", role: "Software Engineer", salary: 85000, joiningDate: "2023-04-10" },
  { id: 2, name: "Priya Nair", email: "priya.nair@example.com", department: "HR", role: "HR Executive", salary: 62000, joiningDate: "2022-08-01" },
  { id: 3, name: "Rohan Mehta", email: "rohan.mehta@example.com", department: "Engineering", role: "Senior Engineer", salary: 115000, joiningDate: "2021-01-18" },
  { id: 4, name: "Sneha Patil", email: "sneha.patil@example.com", department: "Finance", role: "Accountant", salary: 71000, joiningDate: "2023-09-04" },
  { id: 5, name: "Kiran Desai", email: "kiran.desai@example.com", department: "Marketing", role: "Content Strategist", salary: 58000, joiningDate: "2024-02-12" },
  { id: 6, name: "Meera Joshi", email: "meera.joshi@example.com", department: "Engineering", role: "QA Engineer", salary: 78000, joiningDate: "2022-11-21" },
  { id: 7, name: "Vikram Singh", email: "vikram.singh@example.com", department: "Sales", role: "Sales Manager", salary: 96000, joiningDate: "2020-06-15" },
  { id: 8, name: "Anita Rao", email: "anita.rao@example.com", department: "Finance", role: "Finance Analyst", salary: 88000, joiningDate: "2023-03-27" },
];
