INSERT INTO departments (id,name,location) VALUES
(1,'Facilities','Main Block'),(2,'Engineering','Engineering Block'),
(3,'Library','Central Library'),(4,'Sports','Sports Complex');

-- password_hash values are placeholders for learning data, never real passwords.
INSERT INTO users (id,name,email,password_hash,role) VALUES
(1,'Ayesha Khan','ayesha@example.com','demo-hash','admin'),
(2,'Rahul Patil','rahul@example.com','demo-hash','inspector'),
(3,'Sneha Deshmukh','sneha@example.com','demo-hash','inspector'),
(4,'Imran Shaikh','imran@example.com','demo-hash','employee'),
(5,'Priya Nair','priya@example.com','demo-hash','employee'),
(6,'Arjun Mehta','arjun@example.com','demo-hash','employee'),
(7,'Kavita Rao','kavita@example.com','demo-hash','student'),
(8,'Vikram Singh','vikram@example.com','demo-hash','student');

INSERT INTO employees (id,user_id,department_id,job_title,salary,hired_on) VALUES
(1,1,1,'Facilities Manager',85000,'2022-04-01'),
(2,2,1,'Senior Inspector',62000,'2023-01-15'),
(3,3,1,'Inspector',48000,'2023-08-01'),
(4,4,2,'Lab Technician',55000,'2021-11-20'),
(5,5,2,'Systems Engineer',95000,'2020-06-10'),
(6,6,3,'Library Assistant',38000,'2024-02-01'),
(7,NULL,4,'Sports Coordinator',52000,'2022-09-05'),
(8,NULL,3,'Archivist',67000,'2019-03-18');

INSERT INTO facilities (id,department_id,name,type,location,cleanliness_score,status,last_cleaned_at) VALUES
(1,3,'Central Library Washroom','washroom','Library, Floor 1',5.4,'poor','2026-12-08 08:00'),
(2,1,'Main Canteen','canteen','Main Block, Ground Floor',7.8,'good','2026-12-08 12:30'),
(3,1,'Hostel Block A Washroom','washroom','Hostel A, Floor 2',4.6,'poor','2026-12-07 18:00'),
(4,2,'Engineering Block Lobby','lobby','Engineering Block',8.6,'good','2026-12-08 09:15'),
(5,4,'Sports Complex Changing Room','changing_room','Sports Complex',6.2,'needs_attention','2026-12-08 07:45'),
(6,1,'Auditorium Foyer','lobby','Auditorium',9.1,'good','2026-12-08 10:00');

INSERT INTO inspections (id,facility_id,inspector_id,cleanliness_score,odor_score,waste_score,notes,inspected_at) VALUES
(1,1,2,6.0,5.0,6.5,'Bins nearly full','2026-12-01 10:00'),
(2,1,3,5.4,4.5,5.0,'Odour reported; deep clean needed','2026-12-08 11:00'),
(3,2,2,7.8,8.0,7.5,'Kitchen area satisfactory','2026-12-08 13:00'),
(4,3,3,4.6,3.8,4.2,'Blocked drain','2026-12-08 09:30'),
(5,4,2,8.6,9.0,8.4,'Clean and dry','2026-12-08 10:15'),
(6,5,3,6.2,6.0,5.8,'Wet floor near showers','2026-12-08 08:30'),
(7,6,2,9.1,9.2,9.0,'Ready for event','2026-12-08 11:30'),
(8,3,2,5.1,4.4,5.0,'Improvement after cleaning','2026-12-05 09:00');

INSERT INTO complaints (id,facility_id,reported_by,category,description,priority,status,created_at) VALUES
(1,1,7,'odour','Strong odour near entrance','high','open','2026-12-08 11:20'),
(2,1,8,'waste','Overflowing bin','medium','in_progress','2026-12-08 12:00'),
(3,3,7,'plumbing','Blocked drain','high','open','2026-12-08 09:45'),
(4,3,8,'cleanliness','Floor not mopped','medium','open','2026-12-07 19:00'),
(5,5,7,'safety','Wet changing-room floor','high','in_progress','2026-12-08 08:45'),
(6,2,8,'waste','Litter near tables','low','resolved','2026-12-06 14:00'),
(7,1,7,'supplies','No soap available','medium','open','2026-12-08 13:10');
