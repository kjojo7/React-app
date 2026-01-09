-- Create EPMS1 Database
-- Run this script in MySQL to set up the EPMS1 database schema

-- Drop existing database if it exists
DROP DATABASE IF EXISTS EPMS1;

-- Create EPMS1 Database
CREATE DATABASE EPMS1;
USE EPMS1;

-- Create Employee Table
CREATE TABLE IF NOT EXISTS Employee (
  employeeNumber VARCHAR(20) PRIMARY KEY,
  FirstName VARCHAR(50) NOT NULL,
  LastName VARCHAR(50) NOT NULL,
  Position VARCHAR(100),
  Address VARCHAR(255),
  Telephone VARCHAR(20),
  Gender VARCHAR(10),
  hiredDate DATE,
  departmentCode VARCHAR(10),
  FOREIGN KEY (departmentCode) REFERENCES Department(DepartmentCode)
);

-- Create Department Table
CREATE TABLE IF NOT EXISTS Department (
  DepartmentCode VARCHAR(10) PRIMARY KEY,
  DepartmentName VARCHAR(100) NOT NULL,
  GrossSalary DECIMAL(10, 2),
  TotalDeduction DECIMAL(10, 2)
);

-- Create Salary Table
CREATE TABLE IF NOT EXISTS Salary (
  salaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber VARCHAR(20) NOT NULL,
  GrossSalary DECIMAL(10, 2),
  TotalDeduction DECIMAL(10, 2),
  NetSalary DECIMAL(10, 2),
  month VARCHAR(20),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber) ON DELETE CASCADE
);

-- Insert Department Data
INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES
('CW', 'Carwash', 300000, 20000),
('ST', 'Stock', 200000, 5000),
('MC', 'Mechanic', 450000, 40000),
('ADMS', 'Administration Staff', 600000, 70000);

-- Create User Table for Login
CREATE TABLE IF NOT EXISTS User (
  userId INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample user
INSERT INTO User (username, password) VALUES ('user', 'password123');
