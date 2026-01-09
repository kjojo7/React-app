# Database Setup Guide for EPMS

This guide helps you connect your EPMS application to MySQL database.

## Step 1: Verify MySQL is Installed

Check if MySQL is installed on your system:

```bash
mysql --version
```

If not installed, download from: https://dev.mysql.com/downloads/mysql/

## Step 2: Start MySQL Service

### Windows:
```powershell
# Start MySQL Service
net start MySQL80
```

### macOS:
```bash
brew services start mysql
```

### Linux:
```bash
sudo systemctl start mysql
```

## Step 3: Open MySQL Command Line or Workbench

### Option A: MySQL Command Line
```bash
mysql -u root -p
```
Press Enter when prompted for password (if no password is set).

### Option B: MySQL Workbench
1. Open MySQL Workbench
2. Click on your local connection
3. Enter password if prompted

## Step 4: Create the EPMS1 Database

Run this script in MySQL to create the database with all tables:

```sql
source C:\Users\user\Desktop\KANANURA_JOSH_NATIONAL_PRACTICAL_EXAM_2025\backend-project\database-schema-EPMS1.sql;
```

Or manually run:

```sql
-- Create EPMS1 Database
DROP DATABASE IF EXISTS EPMS1;
CREATE DATABASE EPMS1;
USE EPMS1;

-- Create Department Table
CREATE TABLE Department (
  DepartmentCode VARCHAR(10) PRIMARY KEY,
  DepartmentName VARCHAR(100) NOT NULL,
  GrossSalary DECIMAL(10, 2),
  TotalDeduction DECIMAL(10, 2)
);

-- Create Employee Table
CREATE TABLE Employee (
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

-- Create Salary Table
CREATE TABLE Salary (
  salaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber VARCHAR(20) NOT NULL,
  GrossSalary DECIMAL(10, 2),
  TotalDeduction DECIMAL(10, 2),
  NetSalary DECIMAL(10, 2),
  month VARCHAR(20),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber) ON DELETE CASCADE
);

-- Create User Table for Login
CREATE TABLE User (
  userId INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Pre-loaded Departments
INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES
('CW', 'Carwash', 300000, 20000),
('ST', 'Stock', 200000, 5000),
('MC', 'Mechanic', 450000, 40000),
('ADMS', 'Administration Staff', 600000, 70000);

-- Insert sample user (optional)
INSERT INTO User (username, password) VALUES ('admin', 'admin123');
```

## Step 5: Verify Database Setup

Run these commands to verify everything is set up correctly:

```sql
-- Check if database exists
SHOW DATABASES;

-- Check tables in EPMS1
USE EPMS1;
SHOW TABLES;

-- Check departments
SELECT * FROM Department;

-- Check if User table has admin
SELECT * FROM User;
```

Expected output:
- ✅ 4 tables: Department, Employee, Salary, User
- ✅ 4 pre-loaded departments
- ✅ 1 admin user (if added)

## Step 6: Verify Backend Configuration

Check your `.env` file in the backend-project folder:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=EPMS1
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
```

**Important:** Update DB_PASSWORD if your MySQL has a password set.

## Step 7: Start the Application

### Terminal 1 - Backend:
```powershell
cd backend-project
npm start
```

Expected output: `Server running on port 5000`

### Terminal 2 - Frontend:
```powershell
cd frontend-project
npm start
```

Expected output: `Compiled successfully!` and URL: `http://localhost:3000`

## Step 8: Access the Application

1. Open your browser
2. Go to: **http://localhost:3000**
3. Login with any username/password (authentication is enabled in demo mode)
4. You can now:
   - ✅ Add employees to the database
   - ✅ Add departments (in addition to pre-loaded ones)
   - ✅ Create salary records
   - ✅ View monthly reports
   - ✅ All data is now persisted in MySQL!

## Troubleshooting

### Error: "Can't connect to MySQL server"
- Ensure MySQL service is running
- Check username and password in .env file
- Verify localhost is correct host

### Error: "Database EPMS1 doesn't exist"
- Run the database-schema-EPMS1.sql script again
- Check if the script executed without errors

### Error: "Access denied for user 'root'@'localhost'"
- Update DB_PASSWORD in .env file with your MySQL password
- Or reset MySQL root password if forgotten

### Error: "Foreign key constraint fails"
- Ensure all tables were created in correct order
- Check that Department and Employee tables exist before adding Salary records

## Database Connection Details

| Setting | Value |
|---------|-------|
| Host | localhost |
| User | root |
| Password | (blank by default) |
| Database | EPMS1 |
| Port | 3306 |

## Data Persistence

Once connected to the database:
- ✅ All employees you add are saved to DB
- ✅ All salary records are saved to DB
- ✅ All departments are saved to DB
- ✅ Data persists even after restarting the application
- ✅ Full CRUD operations work with the database

## Next Steps

1. Restart your backend server (npm start) after database setup
2. Test the application by adding employees and salary records
3. Verify data appears in both the UI and MySQL

Need help? Check the logs in the backend terminal for any error messages.
