CREATE DATABASE medical_booking
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;

USE medical_booking;

-- المستخدمون (المرضى)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role ENUM('patient','admin') DEFAULT 'patient',
    register_date DATE
);

-- العيادات
CREATE TABLE clinics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    location VARCHAR(150),
    icon VARCHAR(50)
);

-- الأطباء
CREATE TABLE doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    clinic_id INT,
    name VARCHAR(100),
    specialty VARCHAR(100),
    experience VARCHAR(50),
    room VARCHAR(20),
    available_days VARCHAR(50), -- مثال: 0,1,2,3
    working_hours VARCHAR(100), -- مثال: 09:00,10:00,11:00
    FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE CASCADE
);

-- المواعيد
CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT,
    doctor_id INT,
    clinic_id INT,
    date DATE,
    time VARCHAR(10),
    status VARCHAR(20),
    booking_number VARCHAR(50),
    patient_age INT,
    patient_city VARCHAR(100),
    chronic_diseases VARCHAR(10),
    disease_details TEXT,
    allergies TEXT,
    current_medications TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(id),
    FOREIGN KEY (clinic_id) REFERENCES clinics(id)
);
