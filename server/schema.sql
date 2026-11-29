-- Anuradha Dental Clinic Database Schema (PostgreSQL)

CREATE TABLE IF NOT EXISTS patients (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  age INT,
  gender VARCHAR(32),
  phone VARCHAR(32) NOT NULL,
  email VARCHAR(255),
  blood_group VARCHAR(16),
  medical_history TEXT[],
  allergies TEXT[],
  avatar TEXT,
  queue_status VARCHAR(32) DEFAULT 'not-checked-in',
  queue_number INT DEFAULT 0,
  wait_minutes INT DEFAULT 0,
  teeth JSONB,
  habits JSONB,
  comfort_preferences JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appointments (
  id VARCHAR(64) PRIMARY KEY,
  patient_id VARCHAR(64) REFERENCES patients(id) ON DELETE SET NULL,
  patient_name VARCHAR(255) NOT NULL,
  patient_phone VARCHAR(32) NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time VARCHAR(32) NOT NULL,
  service VARCHAR(255) NOT NULL,
  status VARCHAR(32) DEFAULT 'pending',
  fee DECIMAL(10, 2) DEFAULT 0.00,
  paid BOOLEAN DEFAULT FALSE,
  payment_mode VARCHAR(32),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS treatment_plans (
  id VARCHAR(64) PRIMARY KEY,
  patient_id VARCHAR(64) REFERENCES patients(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  teeth_involved INT[],
  total_cost DECIMAL(10, 2) DEFAULT 0.00,
  paid_amount DECIMAL(10, 2) DEFAULT 0.00,
  consent_signed BOOLEAN DEFAULT FALSE,
  stages JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS doctor_tasks (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(64) NOT NULL,
  priority VARCHAR(32) DEFAULT 'medium',
  completed BOOLEAN DEFAULT FALSE,
  due_time VARCHAR(64),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS doctor_wellness (
  id INT PRIMARY KEY DEFAULT 1,
  energy_level INT DEFAULT 8,
  water_intake_liters DECIMAL(4, 2) DEFAULT 2.2,
  cases_today INT DEFAULT 6,
  stress_score INT DEFAULT 3,
  journal_note TEXT,
  focus_goal TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
