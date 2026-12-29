-- Q1: Employees in each department (JOIN)
SELECT d.name AS department, u.name AS employee, e.job_title, e.salary
FROM employees e
JOIN departments d ON d.id = e.department_id
LEFT JOIN users u ON u.id = e.user_id
ORDER BY d.name, e.salary DESC;

-- Q2: Average salary per department, only departments averaging above 50000 (GROUP BY + HAVING)
SELECT d.name AS department, COUNT(e.id) AS employee_count,
       ROUND(AVG(e.salary), 2) AS average_salary
FROM departments d
JOIN employees e ON e.department_id = d.id
GROUP BY d.id, d.name
HAVING AVG(e.salary) > 50000
ORDER BY average_salary DESC;

-- Q3: Highest-paid employee
SELECT u.name AS employee, d.name AS department, e.job_title, e.salary
FROM employees e
LEFT JOIN users u ON u.id = e.user_id
JOIN departments d ON d.id = e.department_id
ORDER BY e.salary DESC
LIMIT 1;

-- Q4: Poor facilities needing urgent attention
SELECT id, name, location, cleanliness_score, status
FROM facilities
WHERE status = 'poor' OR cleanliness_score < 6
ORDER BY cleanliness_score ASC;

-- Q5: Complaint counts per facility (LEFT JOIN keeps facilities with zero complaints)
SELECT f.name AS facility, COUNT(c.id) AS total_complaints,
       SUM(CASE WHEN c.status = 'open' THEN 1 ELSE 0 END) AS open_complaints
FROM facilities f
LEFT JOIN complaints c ON c.facility_id = f.id
GROUP BY f.id, f.name
ORDER BY total_complaints DESC, f.name;

-- Q6: Inspection history for facility 1 (Central Library Washroom), newest first
SELECT i.inspected_at, u.name AS inspector, i.cleanliness_score,
       i.odor_score, i.waste_score, i.notes
FROM inspections i
JOIN users u ON u.id = i.inspector_id
WHERE i.facility_id = 1
ORDER BY i.inspected_at DESC;
