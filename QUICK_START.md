# EPMS - Quick Start Guide

## One-Time Setup

### Step 1: Database Setup
1. Open MySQL command line or MySQL Workbench
2. Run the SQL script:
   ```sql
   source backend-project/database-schema.sql;
   ```
   OR copy-paste the contents of `backend-project/database-schema.sql`

3. Verify database creation:
   ```sql
   USE EPMS;
   SHOW TABLES;
   ```

### Step 2: Backend Installation
```bash
cd backend-project
npm install
npm start
```
Expected: `Server running on port 5000`

### Step 3: Frontend Installation (New Terminal)
```bash
cd frontend-project
npm install
npm start
```
Expected: Browser opens to http://localhost:3000

### Step 4: Login
- Username: `admin`
- Password: `admin123`

---

## Running the Application

### Terminal 1 - Backend
```bash
cd backend-project
npm start
```

### Terminal 2 - Frontend
```bash
cd frontend-project
npm start
```

---

## Features Checklist

✅ User Authentication (Login/Logout)
✅ Employee Management (Create, View)
✅ Department Management (Create, View)
✅ Salary Management (Create, Read, Update, Delete)
✅ Monthly Payroll Reports
✅ Responsive UI with Tailwind CSS
✅ Backend API with Express.js
✅ MySQL Database
✅ Axios API Integration

---

## Important Notes

### Database Connection
- Update `backend-project/.env` if using different MySQL credentials
- Default: localhost, root, no password

### Pre-loaded Data
The database comes with 4 departments:
- CW (Carwash): 300,000 RWF
- ST (Stock): 200,000 RWF
- MC (Mechanic): 450,000 RWF
- ADMS (Admin Staff): 600,000 RWF

### File Locations
- Backend code: `backend-project/`
- Frontend code: `frontend-project/`
- Database schema: `backend-project/database-schema.sql`
- API documentation: `backend-project/routes/`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MySQL connection fails | Ensure MySQL is running, check `.env` credentials |
| Port 5000 in use | Kill process: `Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess \| Stop-Process` |
| Port 3000 in use | Quit other React apps or use: `PORT=3001 npm start` |
| Module not found | Run `npm install` in respective folder |
| Network error | Ensure backend runs before frontend |

---

## What You Can Do

1. **Add Employees** - Register new staff members
2. **Manage Departments** - Create and view departments
3. **Process Payroll** - Create/edit salary records
4. **Generate Reports** - Monthly payroll reports with employee details
5. **Print** - Professional payroll reports for records

---

For detailed documentation, see `README.md`
