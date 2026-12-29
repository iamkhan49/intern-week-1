-- Smart Facility Management Dashboard — database schema (SQLite/MySQL style)
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin','inspector','employee','student'))
);

CREATE TABLE facilities (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  location TEXT NOT NULL,
  cleanliness_score REAL NOT NULL CHECK (cleanliness_score BETWEEN 0 AND 10),
  odor_score REAL NOT NULL DEFAULT 5 CHECK (odor_score BETWEEN 0 AND 10),
  waste_score REAL NOT NULL DEFAULT 5 CHECK (waste_score BETWEEN 0 AND 10),
  footfall INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('good','needs_attention','poor')),
  last_cleaned_at TEXT
);

CREATE TABLE inspections (
  id INTEGER PRIMARY KEY,
  facility_id INTEGER NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
  inspector_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  cleanliness_score REAL NOT NULL CHECK (cleanliness_score BETWEEN 0 AND 10),
  odor_score REAL NOT NULL CHECK (odor_score BETWEEN 0 AND 10),
  waste_score REAL NOT NULL CHECK (waste_score BETWEEN 0 AND 10),
  notes TEXT,
  inspected_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE complaints (
  id INTEGER PRIMARY KEY,
  facility_id INTEGER NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
  reported_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low','medium','high')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','resolved')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_inspections_facility ON inspections(facility_id, inspected_at);
CREATE INDEX idx_complaints_facility ON complaints(facility_id, status);
