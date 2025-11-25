-- Baza de Date Sistem Rezervări

CREATE DATABASE IF NOT EXISTS booking_system;
USE booking_system;

-- Tabela Utilizatori
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    user_type ENUM('client', 'provider', 'admin') DEFAULT 'client',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela Companii/Provideri Servicii
CREATE TABLE companies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(255),
    logo_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela Categorii Servicii
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    parent_id INT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Tabela Servicii
CREATE TABLE services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_id INT NOT NULL,
    category_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INT DEFAULT 30,
    price DECIMAL(10,2) DEFAULT 0.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Tabela Specialiști
CREATE TABLE specialists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_id INT NOT NULL,
    user_id INT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    specialization VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela Orar de Lucru
CREATE TABLE working_hours (
    id INT PRIMARY KEY AUTO_INCREMENT,
    specialist_id INT NOT NULL,
    day_of_week INT NOT NULL, -- 0=Duminică, 1=Luni, ..., 6=Sâmbătă
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (specialist_id) REFERENCES specialists(id) ON DELETE CASCADE
);

-- Tabela Programări
CREATE TABLE appointments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    client_id INT NOT NULL,
    specialist_id INT NOT NULL,
    service_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (specialist_id) REFERENCES specialists(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Tabela Plăți
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MDL',
    payment_method VARCHAR(50),
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    payment_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE
);

-- Date demo
INSERT INTO users (email, password, first_name, last_name, phone, user_type) VALUES
('client@example.com', '$2b$12$LQv3c1yqBWVHxkd5L0kROuP5v6eZ55cY5W5e5N5l5M5d5W5z5V5G', 'Client', 'Demo', '123456789', 'client'),
('provider@example.com', '$2b$12$LQv3c1yqBWVHxkd5L0kROuP5v6eZ5cY5W5e5N5l5M5d5W5z5V5G', 'Provider', 'Demo', '123456788', 'provider'),
('admin@example.com', '$2b$12$LQv3c1yqBWVHxkd5L0kROuP5v6eZ5cY5W5e5N5l5M5d5W5z5V5G', 'Admin', 'Demo', '123456787', 'admin');

INSERT INTO companies (user_id, name, description, address, phone, email) VALUES
(2, 'MedLife Clinic', 'Clinica medicală de top cu specialiști calificați', 'Strada Mihai Viteazul 15, Chișinău', '022123456', 'contact@medlife.md'),
(2, 'Beauty Salon Elite', 'Salon de frumusețe cu servicii premium', 'Bd. Ștefan cel Mare 45, Chișinău', '022654321', 'info@beautysalon.md');

INSERT INTO categories (name, description) VALUES
('Servicii Medicale', 'Consultări și tratamente medicale'),
('Dermatologie', 'Specialitate medicală pentru piele'),
('Frizerie', 'Servicii de frizerie și coafură'),
('Cosmetologie', 'Tratamente cosmetice și estetice');

INSERT INTO services (company_id, category_id, name, description, duration_minutes, price) VALUES
(1, 1, 'Consultatie Generală', 'Consultatie medicală generală', 30, 150.00),
(1, 2, 'Consultatie Dermatologie', 'Consultatie specializată dermatologie', 45, 200.00),
(2, 3, 'Tuns Barbati', 'Tuns modern pentru barbati', 30, 80.00),
(2, 4, 'Manichiura', 'Manichiura completă cu lac', 60, 120.00);

INSERT INTO specialists (company_id, user_id, first_name, last_name, email, phone, specialization) VALUES
(1, 2, 'Dr. Maria', 'Popov', 'maria.popov@medlife.md', '069123456', 'Medic Generalist'),
(1, 2, 'Dr. Ion', 'Ceban', 'ion.ceban@medlife.md', '069123457', 'Dermatolog'),
(2, 2, 'Elena', 'Rusu', 'elena.rusu@beauty.md', '069123458', 'Frizer'),
(2, 2, 'Ana', 'Munteanu', 'ana.munteanu@beauty.md', '069123459', 'Cosmetolog');

INSERT INTO working_hours (specialist_id, day_of_week, start_time, end_time) VALUES
(1, 1, '08:00:00', '16:00:00'),
(1, 2, '08:00:00', '16:00:00'),
(1, 3, '08:00:00', '16:00:00'),
(1, 4, '08:00:00', '16:00:00'),
(1, 5, '08:00:00', '16:00:00'),
(2, 1, '09:00:00', '17:00:00'),
(2, 2, '09:00:00', '17:00:00'),
(2, 3, '09:00:00', '17:00:00'),
(2, 4, '09:00:00', '17:00:00'),
(2, 5, '09:00:00', '17:00:00');

-- Indexuri pentru performanță
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_payments_status ON payments(payment_status);
CREATE INDEX idx_users_email ON users(email);