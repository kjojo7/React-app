# EPMS API Testing Guide

## API Base URL
`http://localhost:5000/api`

## Authentication Endpoints

### 1. Login
**POST** `/auth/login`

**Request:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "username": "admin"
  }
}
```

**Response (Failure):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 2. Logout
**POST** `/auth/logout`

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 3. Check Status
**GET** `/auth/status`

**Response:**
```json
{
  "authenticated": true,
  "user": {
    "username": "admin"
  }
}
```

---

## Employee Endpoints

### 1. Get All Employees
**GET** `/employees`

**Response:**
```json
[
  {
    "employeeNumber": "EMP001",
    "FirstName": "John",
    "LastName": "Doe",
    "Position": "Manager",
    "Address": "123 Main St",
    "Telephone": "+250 XXX XXX XXX",
    "Gender": "Male",
    "hiredDate": "2025-01-15",
    "departmentCode": "CW"
  }
]
```

---

### 2. Get Single Employee
**GET** `/employees/:employeeNumber`

**Example:** `/employees/EMP001`

**Response:**
```json
{
  "employeeNumber": "EMP001",
  "FirstName": "John",
  "LastName": "Doe",
  "Position": "Manager",
  "Address": "123 Main St",
  "Telephone": "+250 XXX XXX XXX",
  "Gender": "Male",
  "hiredDate": "2025-01-15",
  "departmentCode": "CW"
}
```

---

### 3. Create Employee
**POST** `/employees`

**Request:**
```json
{
  "employeeNumber": "EMP002",
  "FirstName": "Jane",
  "LastName": "Smith",
  "Position": "Technician",
  "Address": "456 Oak Ave",
  "Telephone": "+250 XXX XXX XXX",
  "Gender": "Female",
  "hiredDate": "2025-02-01",
  "departmentCode": "MC"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Employee created successfully",
  "id": 1
}
```

---

## Department Endpoints

### 1. Get All Departments
**GET** `/departments`

**Response:**
```json
[
  {
    "DepartmentCode": "CW",
    "DepartmentName": "Carwash",
    "GrossSalary": 300000,
    "TotalDeduction": 20000
  },
  {
    "DepartmentCode": "ST",
    "DepartmentName": "Stock",
    "GrossSalary": 200000,
    "TotalDeduction": 5000
  },
  {
    "DepartmentCode": "MC",
    "DepartmentName": "Mechanic",
    "GrossSalary": 450000,
    "TotalDeduction": 40000
  },
  {
    "DepartmentCode": "ADMS",
    "DepartmentName": "Administration Staff",
    "GrossSalary": 600000,
    "TotalDeduction": 70000
  }
]
```

---

### 2. Get Single Department
**GET** `/departments/:DepartmentCode`

**Example:** `/departments/CW`

**Response:**
```json
{
  "DepartmentCode": "CW",
  "DepartmentName": "Carwash",
  "GrossSalary": 300000,
  "TotalDeduction": 20000
}
```

---

### 3. Create Department
**POST** `/departments`

**Request:**
```json
{
  "DepartmentCode": "HR",
  "DepartmentName": "Human Resources",
  "GrossSalary": 350000,
  "TotalDeduction": 25000
}
```

**Response:**
```json
{
  "success": true,
  "message": "Department created successfully",
  "code": "HR"
}
```

---

## Salary Endpoints

### 1. Get All Salaries
**GET** `/salaries`

**Response:**
```json
[
  {
    "salaryId": 1,
    "employeeNumber": "EMP001",
    "GrossSalary": 300000,
    "TotalDeduction": 20000,
    "NetSalary": 280000,
    "month": "2025-01",
    "FirstName": "John",
    "LastName": "Doe",
    "DepartmentName": "Carwash"
  }
]
```

---

### 2. Get Single Salary
**GET** `/salaries/:salaryId`

**Example:** `/salaries/1`

**Response:**
```json
{
  "salaryId": 1,
  "employeeNumber": "EMP001",
  "GrossSalary": 300000,
  "TotalDeduction": 20000,
  "NetSalary": 280000,
  "month": "2025-01",
  "FirstName": "John",
  "LastName": "Doe",
  "DepartmentName": "Carwash"
}
```

---

### 3. Create Salary Record
**POST** `/salaries`

**Request:**
```json
{
  "employeeNumber": "EMP001",
  "GrossSalary": 300000,
  "TotalDeduction": 20000,
  "month": "2025-01"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Salary record created successfully",
  "id": 1
}
```

---

### 4. Update Salary Record
**PUT** `/salaries/:salaryId`

**Example:** `/salaries/1`

**Request:**
```json
{
  "GrossSalary": 320000,
  "TotalDeduction": 22000,
  "month": "2025-02"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Salary updated successfully"
}
```

---

### 5. Delete Salary Record
**DELETE** `/salaries/:salaryId`

**Example:** `/salaries/1`

**Response:**
```json
{
  "success": true,
  "message": "Salary record deleted successfully"
}
```

---

## Report Endpoints

### 1. Get Monthly Payroll Report
**GET** `/reports/monthly/:month`

**Example:** `/reports/monthly/2025-01`

**Response:**
```json
[
  {
    "FirstName": "John",
    "LastName": "Doe",
    "Position": "Manager",
    "DepartmentName": "Carwash",
    "NetSalary": 280000,
    "month": "2025-01"
  },
  {
    "FirstName": "Jane",
    "LastName": "Smith",
    "Position": "Technician",
    "DepartmentName": "Mechanic",
    "NetSalary": 410000,
    "month": "2025-01"
  }
]
```

---

### 2. Get All Reports
**GET** `/reports`

**Response:**
```json
[
  {
    "employeeNumber": "EMP001",
    "FirstName": "John",
    "LastName": "Doe",
    "Position": "Manager",
    "DepartmentName": "Carwash",
    "GrossSalary": 300000,
    "TotalDeduction": 20000,
    "NetSalary": 280000,
    "month": "2025-01"
  }
]
```

---

## Testing with cURL

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

### Test Get All Employees
```bash
curl http://localhost:5000/api/employees
```

### Test Create Employee
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d "{
    \"employeeNumber\": \"EMP001\",
    \"FirstName\": \"John\",
    \"LastName\": \"Doe\",
    \"Position\": \"Manager\",
    \"Address\": \"123 Main St\",
    \"Telephone\": \"+250 XXX XXX XXX\",
    \"Gender\": \"Male\",
    \"hiredDate\": \"2025-01-15\",
    \"departmentCode\": \"CW\"
  }"
```

### Test Create Salary
```bash
curl -X POST http://localhost:5000/api/salaries \
  -H "Content-Type: application/json" \
  -d "{
    \"employeeNumber\": \"EMP001\",
    \"GrossSalary\": 300000,
    \"TotalDeduction\": 20000,
    \"month\": \"2025-01\"
  }"
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource successfully created |
| 400 | Bad Request - Missing or invalid data |
| 401 | Unauthorized - Login failed |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## Error Responses

### Missing Required Fields
```json
{
  "message": "Missing required fields"
}
```

### Resource Not Found
```json
{
  "message": "Employee not found"
}
```

### Server Error
```json
{
  "success": false,
  "message": "Error creating employee",
  "error": "Error details here"
}
```

---

## Notes

- All timestamps are in `YYYY-MM-DD` format for dates
- Months are in `YYYY-MM` format
- NetSalary is automatically calculated (GrossSalary - TotalDeduction)
- Session tokens expire after 24 hours
- All monetary values are in Rwandan Francs (RWF)
