# EPMS - Pre-Deployment Checklist

## Pre-Submission Checklist

**Project Name:** KANANURA_JOSH_NATIONAL_PRACTICAL_EXAM_2025  
**Date:** November 13, 2025  
**Assessor:** ___________________________

---

## Database Setup Verification

- [ ] MySQL Server is installed and running
- [ ] EPMS database created successfully
- [ ] Database schema script executed:
  ```bash
  mysql -u root -p < backend-project/database-schema.sql
  ```
- [ ] All tables created:
  - [ ] Employee table exists
  - [ ] Department table exists (with 4 departments)
  - [ ] Salary table exists
  - [ ] User table exists (with admin user)
- [ ] Foreign key constraints verified
- [ ] Sample data loaded in Department table

**Sign-off:** ___________________________  Date: ___________

---

## Backend Setup Verification

### Installation
- [ ] Node.js v14+ installed
- [ ] npm installed and accessible
- [ ] Backend folder: `backend-project/` exists
- [ ] `package.json` contains all dependencies:
  ```
  ✓ express
  ✓ mysql2
  ✓ cors
  ✓ dotenv
  ✓ bcryptjs
  ✓ jsonwebtoken
  ✓ express-session
  ✓ body-parser
  ```
- [ ] `npm install` completed without errors
- [ ] `node_modules/` folder created

### Configuration
- [ ] `.env` file exists with correct values:
  ```
  DB_HOST=localhost
  DB_USER=root
  DB_PASSWORD=
  DB_NAME=EPMS
  PORT=5000
  JWT_SECRET=your_jwt_secret_key_here
  ```
- [ ] Database connection credentials correct
- [ ] Port 5000 available and not in use

### Code Files
- [ ] `server.js` - Main server file ✓
- [ ] `config/database.js` - Database connection ✓
- [ ] `routes/auth.js` - Authentication ✓
- [ ] `routes/employees.js` - Employee CRUD ✓
- [ ] `routes/departments.js` - Department CRUD ✓
- [ ] `routes/salaries.js` - Salary CRUD ✓
- [ ] `routes/reports.js` - Report generation ✓

### Testing
- [ ] `npm start` starts without errors
- [ ] Console shows: "Server running on port 5000"
- [ ] No console errors or warnings
- [ ] Health check endpoint responds: `GET http://localhost:5000/api/health`

**Sign-off:** ___________________________  Date: ___________

---

## Frontend Setup Verification

### Installation
- [ ] Node.js v14+ installed (verified above)
- [ ] Frontend folder: `frontend-project/` exists
- [ ] `package.json` contains all dependencies:
  ```
  ✓ react@18.2.0
  ✓ react-dom@18.2.0
  ✓ react-router-dom@6.8.0
  ✓ axios@1.3.0
  ✓ tailwindcss@3.2.4
  ✓ postcss@8.4.21
  ✓ autoprefixer@10.4.13
  ✓ react-scripts@5.0.1
  ```
- [ ] `npm install` completed without errors
- [ ] `node_modules/` folder created

### Configuration
- [ ] `tailwind.config.js` exists
- [ ] `postcss.config.js` exists
- [ ] Backend API URL configured in `api.js`:
  ```javascript
  const API_URL = 'http://localhost:5000/api';
  ```

### Code Files
- [ ] `src/App.js` - Main app component ✓
- [ ] `src/Login.js` - Login page ✓
- [ ] `src/Employee.js` - Employee management ✓
- [ ] `src/Department.js` - Department management ✓
- [ ] `src/Salary.js` - Salary management ✓
- [ ] `src/Reports.js` - Reports page ✓
- [ ] `src/api.js` - Axios client ✓
- [ ] `src/index.js` - React entry point ✓
- [ ] `src/index.css` - Global styles ✓
- [ ] `public/index.html` - HTML template ✓

### Testing
- [ ] `npm start` starts without errors
- [ ] Browser opens to http://localhost:3000
- [ ] No console errors in browser DevTools
- [ ] Login page displays correctly
- [ ] Demo credentials work: admin/admin123

**Sign-off:** ___________________________  Date: ___________

---

## Functionality Testing

### Authentication
- [ ] Login page displays correctly
- [ ] Demo login works: admin/admin123
- [ ] Invalid login shows error message
- [ ] Logout button visible when logged in
- [ ] Logout clears session
- [ ] Cannot access pages without logging in

### Employee Management
- [ ] Employee page accessible from menu
- [ ] Employee form displays all fields:
  - [ ] Employee Number
  - [ ] First Name
  - [ ] Last Name
  - [ ] Position
  - [ ] Address
  - [ ] Telephone
  - [ ] Gender
  - [ ] Hired Date
  - [ ] Department dropdown
- [ ] Add employee successfully
- [ ] Added employee appears in list
- [ ] Multiple employees can be added
- [ ] Employee list table shows all data

### Department Management
- [ ] Department page accessible from menu
- [ ] 4 pre-loaded departments visible:
  - [ ] CW (Carwash)
  - [ ] ST (Stock)
  - [ ] MC (Mechanic)
  - [ ] ADMS (Administration Staff)
- [ ] Department form displays all fields
- [ ] Can add new department
- [ ] New department appears in list
- [ ] Department data displayed correctly

### Salary Management
- [ ] Salary page accessible from menu
- [ ] Employee dropdown populated with employees
- [ ] Can create salary record
- [ ] Net Salary auto-calculated (Gross - Deduction)
- [ ] Created salary appears in list
- [ ] Can edit salary record
  - [ ] Edit button changes form state
  - [ ] Values populate in form
  - [ ] Cancel button available
  - [ ] Update saves changes
- [ ] Can delete salary record
  - [ ] Confirmation dialog appears
  - [ ] Record deleted after confirmation

### Reports
- [ ] Reports page accessible from menu
- [ ] Month selector populated with available months
- [ ] Can generate monthly payroll report
- [ ] Report shows: FirstName, LastName, Position, Department, NetSalary
- [ ] Report data matches salary records
- [ ] Print button works
- [ ] Complete salary history displays
- [ ] All salary records visible in history table

### Navigation
- [ ] All menu items present:
  - [ ] Employee
  - [ ] Department
  - [ ] Salary
  - [ ] Reports
  - [ ] Logout
- [ ] Menu links navigate correctly
- [ ] Logout button visible in top-right
- [ ] Welcome message shows username

**Sign-off:** ___________________________  Date: ___________

---

## Data Integrity Testing

### Database Relationships
- [ ] Foreign key constraints enforced
- [ ] Cannot add employee to non-existent department
- [ ] Salary records linked to employees
- [ ] Deleting salary doesn't affect employee

### Calculations
- [ ] Net Salary = Gross Salary - Total Deduction
- [ ] Calculations accurate for multiple records
- [ ] Decimal values handled correctly

### Data Persistence
- [ ] Data saved in database
- [ ] Data survives page refresh
- [ ] Data survives logout/login
- [ ] Data visible across all sessions

**Sign-off:** ___________________________  Date: ___________

---

## Responsive Design Testing

### Desktop (1024px+)
- [ ] All elements properly displayed
- [ ] 2-column layout for forms and lists
- [ ] Navigation bar horizontal
- [ ] Tables readable without scrolling

### Tablet (768px - 1023px)
- [ ] Layout adjusts appropriately
- [ ] Elements properly sized
- [ ] Forms still functional
- [ ] Touch targets adequate

### Mobile (320px - 767px)
- [ ] Single column layout
- [ ] Navigation accessible
- [ ] Forms readable and usable
- [ ] Buttons properly sized for touch
- [ ] Tables scrollable if needed

**Sign-off:** ___________________________  Date: ___________

---

## Performance Testing

### Load Times
- [ ] Initial page load < 3 seconds
- [ ] Navigation between pages < 1 second
- [ ] API responses < 500ms

### Network
- [ ] All CORS requests successful
- [ ] No network errors in DevTools
- [ ] Proper headers set

### Browser Console
- [ ] No JavaScript errors
- [ ] No warnings (unless expected)
- [ ] No undefined variables

**Sign-off:** ___________________________  Date: ___________

---

## Documentation Verification

- [ ] `README.md` exists and is comprehensive
- [ ] `QUICK_START.md` exists with clear instructions
- [ ] `API_TESTING.md` exists with all endpoints
- [ ] `TEST_SCENARIOS.md` exists with test cases
- [ ] `PROJECT_SUMMARY.md` exists with overview
- [ ] `database-schema.sql` exists
- [ ] Code comments present where needed
- [ ] All documentation is accurate and up-to-date

**Sign-off:** ___________________________  Date: ___________

---

## File Structure Verification

```
KANANURA_JOSH_NATIONAL_PRACTICAL_EXAM_2025/
├── README.md ............................ [ ]
├── QUICK_START.md ....................... [ ]
├── API_TESTING.md ....................... [ ]
├── TEST_SCENARIOS.md .................... [ ]
├── PROJECT_SUMMARY.md ................... [ ]
├── .gitignore ........................... [ ]
│
├── backend-project/
│   ├── config/database.js .............. [ ]
│   ├── routes/auth.js .................. [ ]
│   ├── routes/employees.js ............. [ ]
│   ├── routes/departments.js ........... [ ]
│   ├── routes/salaries.js .............. [ ]
│   ├── routes/reports.js ............... [ ]
│   ├── server.js ....................... [ ]
│   ├── package.json .................... [ ]
│   ├── .env ............................ [ ]
│   ├── database-schema.sql ............. [ ]
│   ├── .gitignore ...................... [ ]
│   └── node_modules/ ................... [ ]
│
└── frontend-project/
    ├── public/index.html ............... [ ]
    ├── src/App.js ...................... [ ]
    ├── src/Login.js .................... [ ]
    ├── src/Employee.js ................. [ ]
    ├── src/Department.js ............... [ ]
    ├── src/Salary.js ................... [ ]
    ├── src/Reports.js .................. [ ]
    ├── src/api.js ...................... [ ]
    ├── src/index.js .................... [ ]
    ├── src/index.css ................... [ ]
    ├── tailwind.config.js .............. [ ]
    ├── postcss.config.js ............... [ ]
    ├── package.json .................... [ ]
    ├── .gitignore ...................... [ ]
    └── node_modules/ ................... [ ]
```

**Sign-off:** ___________________________  Date: ___________

---

## Requirements Fulfillment

- [ ] 1. ERD designed with 3 entities and relationships
- [ ] 2. Database created with Employee, Department, Salary tables
- [ ] 3. Work saved in correct folder: `FirstName_LastName_National_Practical_Exam_2025`
- [ ] 4. React.js frontend environment prepared
- [ ] 5. Node.js runtime environment prepared
- [ ] 6. React components created with UI features
- [ ] 7. Menu bar with Employee, Department, Salary, Reports, Logout
- [ ] 8. Backend developed with Express.js and MySQL/MongoDB
- [ ] 9. Responsive design with Tailwind CSS
- [ ] 10. Insert operation on all 4 forms (Employee, Department, Salary)
- [ ] 11. Delete, Update, Retrieve on Salary form only
- [ ] 12. Session-based login with username/password
- [ ] 13. Frontend integrated with backend using Axios
- [ ] 14. Monthly payroll report with employee details and net salary
- [ ] 15. Project ready for submission and removal

**Sign-off:** ___________________________  Date: ___________

---

## Final Checklist

### Code Quality
- [ ] No console errors or warnings
- [ ] Code is clean and well-organized
- [ ] Comments added where needed
- [ ] No hardcoded sensitive data (except demo)
- [ ] Proper error handling
- [ ] Validation on forms

### Security
- [ ] Environment variables used for sensitive data
- [ ] CORS properly configured
- [ ] Session security enabled
- [ ] Input validation implemented
- [ ] No SQL injection vulnerabilities
- [ ] Passwords not stored in plain text (in production)

### Deployment Ready
- [ ] All files present and correct
- [ ] Dependencies listed in package.json
- [ ] Database script provided
- [ ] Configuration via .env file
- [ ] README explains setup process
- [ ] API documentation provided

### Testing Complete
- [ ] Manual testing done
- [ ] All CRUD operations tested
- [ ] Forms validated
- [ ] Reports generated correctly
- [ ] Responsive design tested
- [ ] API endpoints tested

**Sign-off:** ___________________________  Date: ___________

---

## Ready for Submission

- [ ] All checklist items complete
- [ ] No outstanding issues
- [ ] Documentation complete
- [ ] Testing complete
- [ ] Code ready for assessment

**Project Status:** ☐ Ready  ☐ Needs Review  ☐ Not Ready

**Assessor Comments:**
```
________________________________________________________________
________________________________________________________________
________________________________________________________________
```

**Assessor Signature:** ___________________________  Date: ___________

---

## Post-Assessment Removal

**WARNING:** Before removing the project, ensure assessor approval.

To remove the project folder:
```bash
# Backup first (if needed)
# Then delete:
Remove-Item -Path "C:\Users\user\Desktop\KANANURA_JOSH_NATIONAL_PRACTICAL_EXAM_2025" -Recurse -Force
```

**Removal Authorized by:** ___________________________  Date: ___________

**Removal Completed:** ☐ Yes  ☐ No

---

**Project:** Employee Payroll Management System (EPMS)  
**Student:** Kananura Josh  
**Assessment Date:** November 13, 2025  
**Exam:** National Practical Exam 2025
