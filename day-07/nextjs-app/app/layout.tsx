import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Dashboard — Next.js (Day 7)",
  description: "Employee management built with the Next.js App Router",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">Employee Dashboard</Link>
          <nav>
            <Link href="/employees">Employees</Link>
            <Link href="/employees/create">Add Employee</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Day 7 · Next.js App Router + Node API · Sample data only</footer>
      </body>
    </html>
  );
}
