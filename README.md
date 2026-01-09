# Employee Payroll Management System (EPMS)

## Project Overview
A complete web-based Employee Payroll Management System for SmartPark company. This system handles employee records, department management, salary processing, and payroll reports.

## Project Structure

```
KANANURA_JOSH_NATIONAL_PRACTICAL_EXAM_2025/
├── backend-project/          # Node.js/Express backend
│   ├── config/
│   │   └── database.js       # MySQL connection pool
│   ├── routes/
│   │   ├── auth.js           # Authentication endpoints
│   │   ├── employees.js      # Employee CRUD operations
│   │   ├── departments.js    # Department CRUD operations
│   │   ├── salaries.js       # Salary CRUD operations
│   │   └── reports.js        # Report generation endpoints
│   ├── server.js             # Main server file
│   ├── package.json          # Backend dependencies
│   ├── .env                  # Environment variables
│   └── database-schema.sql   # Database schema
├── frontend-project/         # React.js frontend
│   ├── public/
│   │   └── index.html        # HTML entry point
│   ├── src/
│   │   ├── api.js            # Axios API client
│   │   ├── App.js            # Main app component with routing
│   │   ├── Login.js          # Login component
│   │   ├── Employee.js       # Employee management page
│   │   ├── Department.js     # Department management page
│   │   ├── Salary.js         # Salary management page
│   │   ├── Reports.js        # Reports page
│   │   ├── index.js          # React entry point
│   │   └── index.css         # Global styles
│   ├── tailwind.config.js    # Tailwind CSS config
│   ├── postcss.config.js     # PostCSS config
│   └── package.json          # Frontend dependencies
└── README.md                 # This file
```

## Features

### 1. User Authentication
- Session-based login with username and password
- Demo credentials: `admin` / `admin123`
- Secure logout functionality

### 2. Employee Management
- Add new employees with details:
  - Employee Number, First Name, Last Name
  - Position, Address, Telephone, Gender
  - Hired Date, Department Assignment
- View all employees in a data table

### 3. Department Management
- Add new departments with:
  - Department Code, Department Name
  - Gross Salary, Total Deduction
- Pre-loaded departments:
  - CW (Carwash): 300,000 RWF gross, 20,000 RWF deduction
  - ST (Stock): 200,000 RWF gross, 5,000 RWF deduction
  - MC (Mechanic): 450,000 RWF gross, 40,000 RWF deduction
  - ADMS (Administration Staff): 600,000 RWF gross, 70,000 RWF deduction

### 4. Salary Management
- Create salary records with:
  - Employee selection, Gross Salary, Total Deduction
  - Automatic Net Salary calculation
  - Month of payment
- Update salary records
- Delete salary records
- View all salary records with employee details

### 5. Payroll Reports
- Generate monthly payroll reports showing:
  - Employee First Name, Last Name, Position
  - Department Name, Net Salary
- View complete salary history
- Print reports functionality

### 6. Responsive UI
- Mobile-friendly design using Tailwind CSS
- Modern, intuitive user interface
- Navigation menu with all main sections

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL2** - MySQL database driver
- **JWT & bcryptjs** - Security
- **express-session** - Session management
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

### Database
- **MySQL** - Relational database

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL Server
- Git (optional)

### 1. Database Setup

**Create EPMS Database:**

Open MySQL and run the SQL script from `backend-project/database-schema.sql`:

```bash
mysql -u root -p < backend-project/database-schema.sql
```

Or manually:
1. Open MySQL Workbench or command line
2. Run the SQL commands in `database-schema.sql`
3. Verify tables are created:
   ```sql
   USE EPMS;
   SHOW TABLES;
   SELECT * FROM Department;
   ```

### 2. Backend Setup

Navigate to the backend project:

```bash
cd backend-project
```

Install dependencies:

```bash
npm install
```

Configure environment variables (`.env` file):

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=         # Leave blank if no password
DB_NAME=EPMS
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
```

Start the backend server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

**Expected output:**
```
Server running on port 5000
```

### 3. Frontend Setup

In a new terminal, navigate to the frontend project:

```bash
cd frontend-project
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

This will automatically open `http://localhost:3000` in your browser.

## Usage Guide

### Login
1. Access the application at `http://localhost:3000`
2. Enter credentials:
   - Username: `admin`
   - Password: `admin123`
3. Click Login

### Adding Employee
1. Navigate to **Employee** section
2. Fill in employee details form
3. Click **Add Employee**
4. View added employees in the list

### Managing Department
1. Navigate to **Department** section
2. Fill in department details (Note: Insert-only operation)
3. Click **Add Department**
4. View all departments in the list

### Managing Salary
1. Navigate to **Salary** section
2. Select employee from dropdown
3. Enter Gross Salary and Total Deduction
4. Select Month of payment
5. Click **Add Record** to create or **Update** to edit
6. Use **Delete** button to remove salary records

### Viewing Reports
1. Navigate to **Reports** section
2. Select a month from dropdown
3. Click **Generate Report** to view monthly payroll
4. Click **Print** to print the report
5. Scroll down to view complete salary history

### Logout
Click the **Logout** button in the top-right corner

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/status` - Check authentication status

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get specific employee
- `POST /api/employees` - Create new employee

### Departments
- `GET /api/departments` - Get all departments
- `GET /api/departments/:code` - Get specific department
- `POST /api/departments` - Create new department

### Salaries
- `GET /api/salaries` - Get all salaries
- `GET /api/salaries/:id` - Get specific salary
- `POST /api/salaries` - Create new salary record
- `PUT /api/salaries/:id` - Update salary record
- `DELETE /api/salaries/:id` - Delete salary record

### Reports
- `GET /api/reports` - Get all salary data
- `GET /api/reports/monthly/:month` - Get monthly payroll report

## Database Schema

### Employee Table
```sql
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
```

### Department Table
```sql
CREATE TABLE Department (
  DepartmentCode VARCHAR(10) PRIMARY KEY,
  DepartmentName VARCHAR(100) NOT NULL,
  GrossSalary DECIMAL(10, 2),
  TotalDeduction DECIMAL(10, 2)
);
```

### Salary Table
```sql
CREATE TABLE Salary (
  salaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber VARCHAR(20) NOT NULL,
  GrossSalary DECIMAL(10, 2),
  TotalDeduction DECIMAL(10, 2),
  NetSalary DECIMAL(10, 2),
  month VARCHAR(20),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
);
```

## CRUD Operations Summary

| Entity | Create | Read | Update | Delete |
|--------|--------|------|--------|--------|
| Employee | ✓ | ✓ | ✗ | ✗ |
| Department | ✓ | ✓ | ✗ | ✗ |
| Salary | ✓ | ✓ | ✓ | ✓ |

## Testing the Application

### Test Employee Creation
1. Go to Employee page
2. Add: EMP001, John, Doe, Manager, Address, Phone, Male, Date, CW
3. Verify employee appears in the list

### Test Department Creation
1. Go to Department page
2. Add: TEST, Test Dept, 100000, 10000
3. Verify in the list

### Test Salary Management
1. Go to Salary page
2. Create: Select EMP001, Gross 300000, Deduction 20000, Month 2025-01
3. Edit: Click Edit, change values, click Update
4. Delete: Click Delete and confirm
5. View report for that month

### Test Reports
1. Go to Reports
2. Select month with data
3. Click Generate Report
4. Verify employee names, positions, departments, and net salary
5. Click Print

## Troubleshooting

### Backend won't start
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solution:** Ensure MySQL server is running
```bash
# Windows
net start MySQL80

# Mac
brew services start mysql

# Linux
sudo service mysql start
```

### Frontend connection error
```
Network Error: connect ECONNREFUSED
```
**Solution:** Ensure backend is running on port 5000
- Check if `npm start` is running in backend folder
- Verify firewall settings

### Port already in use
```
Error: listen EADDRINUSE :::5000
```
**Solution:** Kill process on port 5000
```bash
# Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

## Notes

- All salary calculations are automated (NetSalary = GrossSalary - TotalDeduction)
- Session timeout is set to 24 hours
- All forms validate required fields on the frontend
- Database uses FOREIGN KEY constraints for data integrity
- Reports can be filtered by month and printed

## Security Considerations

- Passwords are stored in plain text in the demo (use bcryptjs in production)
- JWT tokens are used for extended functionality
- Session-based authentication is implemented
- CORS is enabled for localhost development
- In production, use HTTPS and secure environment variables

## Future Enhancements

- User role-based access control (HR Manager, Finance, Admin)
- Email notifications for payroll
- Employee self-service portal
- Advanced filtering and search in reports
- Export to PDF/Excel functionality
- Multi-currency support
- Overtime and bonus management
- Tax calculations

## Support

For issues or questions, review the API documentation in the README or check the browser console for error messages.

---

**Created:** November 2025  
**Project Name:** KANANURA_JOSH_NATIONAL_PRACTICAL_EXAM_2025
