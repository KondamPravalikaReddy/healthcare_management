-- ===================================
-- HEALTHCARE DATABASE SETUP
-- ===================================

-- Create database
CREATE DATABASE IF NOT EXISTS healthcare_db;

-- Use database
USE healthcare_db;

-- ===================================
-- PATIENT TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS Patient (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    dob DATE NOT NULL,
    gender VARCHAR(10) NOT NULL,
    address TEXT,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    insurance_info TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_phone (phone),
    INDEX idx_email (email)
);

-- ===================================
-- DOCTOR TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS Doctor (
    doctor_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(255) NOT NULL UNIQUE,
    schedule TEXT,
    experience_years INT,
    rating DECIMAL(3,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_specialization (specialization),
    INDEX idx_email (email)
);

-- ===================================
-- APPOINTMENT TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS Appointment (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES Patient(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES Doctor(doctor_id) ON DELETE CASCADE,
    INDEX idx_appointment_date (appointment_date),
    INDEX idx_patient_id (patient_id),
    INDEX idx_doctor_id (doctor_id),
    INDEX idx_status (status)
);

-- ===================================
-- BILLING TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS Billing (
    billing_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    appointment_id INT,
    amount DECIMAL(10, 2) NOT NULL,
    billing_date DATE NOT NULL DEFAULT CURDATE(),
    payment_status VARCHAR(50) NOT NULL DEFAULT 'UNPAID',
    invoice_pdf_path TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES Patient(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (appointment_id) REFERENCES Appointment(appointment_id) ON DELETE SET NULL,
    INDEX idx_patient_id (patient_id),
    INDEX idx_payment_status (payment_status)
);

-- ===================================
-- USER TABLE (for authentication)
-- ===================================
CREATE TABLE IF NOT EXISTS User (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_username (username)
);

-- ===================================
-- INSERT SAMPLE DATA (Optional)
-- ===================================

-- Insert sample doctors
INSERT INTO Doctor (first_name, last_name, specialization, phone, email, schedule, experience_years, rating) VALUES
('Rajesh', 'Kumar', 'Cardiology', '9876543210', 'rajesh.kumar@hospital.com', 'Mon-Fri: 9AM-5PM', 15, 4.8),
('Priya', 'Sharma', 'Pediatrics', '9876543211', 'priya.sharma@hospital.com', 'Mon-Sat: 10AM-6PM', 10, 4.7),
('Amit', 'Patel', 'Orthopedics', '9876543212', 'amit.patel@hospital.com', 'Tue-Sun: 8AM-4PM', 12, 4.6),
('Sneha', 'Reddy', 'Dermatology', '9876543213', 'sneha.reddy@hospital.com', 'Mon-Fri: 11AM-7PM', 8, 4.9),
('Vikram', 'Singh', 'Neurology', '9876543214', 'vikram.singh@hospital.com', 'Wed-Mon: 9AM-5PM', 20, 4.8),
('Anita', 'Desai', 'General Medicine', '9876543215', 'anita.desai@hospital.com', 'Mon-Sat: 8AM-4PM', 18, 4.5),
('Karthik', 'Iyer', 'ENT', '9876543216', 'karthik.iyer@hospital.com', 'Tue-Sun: 10AM-6PM', 9, 4.6),
('Meera', 'Nair', 'Ophthalmology', '9876543217', 'meera.nair@hospital.com', 'Mon-Fri: 9AM-5PM', 14, 4.7);

-- ===================================
-- CREATE VIEWS (Optional)
-- ===================================

-- View: Patient Appointments
CREATE VIEW IF NOT EXISTS Patient_Appointments AS
SELECT 
    p.patient_id,
    p.first_name,
    p.last_name,
    p.email,
    p.phone,
    a.appointment_id,
    a.appointment_date,
    a.status,
    a.notes,
    d.first_name AS doctor_first_name,
    d.last_name AS doctor_last_name,
    d.specialization
FROM Patient p
INNER JOIN Appointment a ON p.patient_id = a.patient_id
INNER JOIN Doctor d ON a.doctor_id = d.doctor_id;

-- View: Doctor Appointments
CREATE VIEW IF NOT EXISTS Doctor_Appointments AS
SELECT 
    d.doctor_id,
    d.first_name,
    d.last_name,
    d.specialization,
    d.email,
    a.appointment_id,
    a.appointment_date,
    a.status,
    p.first_name AS patient_first_name,
    p.last_name AS patient_last_name,
    p.phone AS patient_phone
FROM Doctor d
INNER JOIN Appointment a ON d.doctor_id = a.doctor_id
INNER JOIN Patient p ON a.patient_id = p.patient_id;

-- ===================================
-- STORED PROCEDURES (Optional)
-- ===================================

-- Procedure: Get Patient Balance
CREATE PROCEDURE IF NOT EXISTS GetPatientBalance(IN patient_id INT)
BEGIN
    SELECT 
        p.patient_id,
        p.first_name,
        p.last_name,
        SUM(b.amount) AS total_amount,
        SUM(CASE WHEN b.payment_status = 'UNPAID' THEN b.amount ELSE 0 END) AS unpaid_amount
    FROM Patient p
    LEFT JOIN Billing b ON p.patient_id = b.patient_id
    WHERE p.patient_id = patient_id
    GROUP BY p.patient_id;
END;

-- Procedure: Book Appointment
CREATE PROCEDURE IF NOT EXISTS BookAppointment(
    IN p_patient_id INT,
    IN p_doctor_id INT,
    IN p_appointment_date DATETIME,
    IN p_notes TEXT
)
BEGIN
    INSERT INTO Appointment (patient_id, doctor_id, appointment_date, status, notes)
    VALUES (p_patient_id, p_doctor_id, p_appointment_date, 'PENDING', p_notes);
END;

-- ===================================
-- TRIGGERS (Optional)
-- ===================================

-- Trigger: Auto-create billing on appointment confirmation
CREATE TRIGGER IF NOT EXISTS create_billing_on_confirmation
AFTER UPDATE ON Appointment
FOR EACH ROW
BEGIN
    IF NEW.status = 'CONFIRMED' AND OLD.status != 'CONFIRMED' THEN
        INSERT INTO Billing (patient_id, appointment_id, amount, payment_status)
        VALUES (NEW.patient_id, NEW.appointment_id, 500.00, 'UNPAID');
    END IF;
END;

-- ===================================
-- GRANT PERMISSIONS (Optional)
-- ===================================

-- Grant all privileges to user
GRANT ALL PRIVILEGES ON healthcare_db.* TO 'root'@'localhost';

-- Flush privileges
FLUSH PRIVILEGES;

-- ===================================
-- SHOW ALL TABLES
-- ===================================
SHOW TABLES;

-- ===================================
-- DESCRIBE TABLES
-- ===================================
DESCRIBE Patient;
DESCRIBE Doctor;
DESCRIBE Appointment;
DESCRIBE Billing;
DESCRIBE User;