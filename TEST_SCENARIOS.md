# EPMS - Complete Test Scenarios

## Pre-requisites
- Backend running on http://localhost:5000
- Frontend running on http://localhost:3000
- MySQL database EPMS created with schema
- Departments pre-loaded

---

## Test Scenario 1: User Authentication

### 1.1 Successful Login
**Steps:**
1. Open http://localhost:3000
2. Enter username: `admin`
3. Enter password: `admin123`
4. Click Login

**Expected Result:**
- ✅ Successfully redirected to Employee page
- ✅ User welcome message displays "Welcome, admin!"
- ✅ All navigation menu items are visible

**Test Status:** ___________

---

### 1.2 Failed Login - Invalid Credentials
**Steps:**
1. Open http://localhost:3000
2. Enter username: `admin`
3. Enter password: `wrong`
4. Click Login

**Expected Result:**
- ✅ Error message: "Invalid username or password"
- ✅ Remain on login page
- ✅ Form fields cleared

**Test Status:** ___________

---

### 1.3 Logout
**Steps:**
1. While logged in, click Logout button (top-right)

**Expected Result:**
- ✅ Redirected to login page
- ✅ Session cleared
- ✅ Cannot access other pages without logging in again

**Test Status:** ___________

---

## Test Scenario 2: Employee Management

### 2.1 Add Single Employee
**Steps:**
1. Navigate to Employee page
2. Fill form:
   - Employee Number: `EMP001`
   - First Name: `Joshua`
   - Last Name: `Kananura`
   - Position: `Senior Manager`
   - Address: `123 Rubavu Street, Rubavu`
   - Telephone: `+250 788 111 111`
   - Gender: `Male`
   - Hired Date: `2023-01-15`
   - Department: `CW` (Carwash)
3. Click Add Employee

**Expected Result:**
- ✅ Success message appears
- ✅ Employee appears in the employee list on right side
- ✅ Form fields are cleared
- ✅ Employee Number shows as `EMP001`

**Test Status:** ___________

---

### 2.2 Add Multiple Employees
**Steps:**
1. Repeat 2.1 with these employees:
   - EMP002, Jean, Mukiza, Technician, Address, +250 788 222 222, Female, 2023-02-20, MC
   - EMP003, Paul, Niyonkuru, Driver, Address, +250 788 333 333, Male, 2023-03-10, ST
   - EMP004, Alice, Nyirahabineza, Admin, Address, +250 788 444 444, Female, 2023-04-05, ADMS

**Expected Result:**
- ✅ All 4 employees appear in the list
- ✅ Employee list shows all details correctly

**Test Status:** ___________

---

### 2.3 View Employee List
**Steps:**
1. Navigate to Employee page
2. Observe the right panel "Employee List"

**Expected Result:**
- ✅ Table displays:
  - Employee #
  - Name (First + Last)
  - Position
  - Department
- ✅ All previously added employees are visible
- ✅ Data is correctly formatted

**Test Status:** ___________

---

## Test Scenario 3: Department Management

### 3.1 View Pre-loaded Departments
**Steps:**
1. Navigate to Department page
2. Observe the right panel "Department List"

**Expected Result:**
- ✅ Shows 4 departments:
  | Code | Name | Gross Salary | Deduction |
  |------|------|--------------|-----------|
  | CW | Carwash | 300,000 | 20,000 |
  | ST | Stock | 200,000 | 5,000 |
  | MC | Mechanic | 450,000 | 40,000 |
  | ADMS | Admin Staff | 600,000 | 70,000 |

**Test Status:** ___________

---

### 3.2 Add New Department
**Steps:**
1. Navigate to Department page
2. Fill form:
   - Department Code: `SE`
   - Department Name: `Security`
   - Gross Salary: `250000`
   - Total Deduction: `15000`
3. Click Add Department

**Expected Result:**
- ✅ Success message appears
- ✅ New department appears in list
- ✅ Values are correctly displayed
- ✅ Form fields cleared

**Test Status:** ___________

---

## Test Scenario 4: Salary Management

### 4.1 Create Salary Record
**Steps:**
1. Navigate to Salary page
2. Fill form:
   - Employee: `Joshua Kananura (EMP001)`
   - Gross Salary: `300000`
   - Total Deduction: `20000`
   - Month: `2025-01` (January 2025)
3. Click Add Record

**Expected Result:**
- ✅ Success message: "Salary record added successfully!"
- ✅ Record appears in Salary Records table
- ✅ Net Salary auto-calculated: 280,000
- ✅ Form cleared
- ✅ Shows: EMP001, 300,000, 20,000, 280,000, 2025-01

**Test Status:** ___________

---

### 4.2 Create Multiple Salary Records
**Steps:**
1. Add salary records for all employees for month 2025-01:
   - EMP002 (Jean): Gross 450,000, Deduction 40,000
   - EMP003 (Paul): Gross 200,000, Deduction 5,000
   - EMP004 (Alice): Gross 600,000, Deduction 70,000

**Expected Result:**
- ✅ All 4 salary records appear in table
- ✅ Net salaries correctly calculated:
  - EMP001: 280,000 RWF
  - EMP002: 410,000 RWF
  - EMP003: 195,000 RWF
  - EMP004: 530,000 RWF

**Test Status:** ___________

---

### 4.3 Edit Salary Record
**Steps:**
1. In Salary page, find EMP001 record
2. Click Edit button
3. Change:
   - Gross Salary: `320000`
   - Total Deduction: `22000`
   - Month: `2025-02`
4. Click Update Record

**Expected Result:**
- ✅ Button changes to "Update Record"
- ✅ Form shows current values
- ✅ Success message appears
- ✅ Record updates in table
- ✅ Net Salary recalculated: 298,000
- ✅ Cancel button available to revert

**Test Status:** ___________

---

### 4.4 Delete Salary Record
**Steps:**
1. In Salary page, find a salary record (e.g., the one just updated)
2. Click Delete button
3. Confirm deletion in popup

**Expected Result:**
- ✅ Confirmation dialog appears
- ✅ Record is removed from table
- ✅ Success message: "Salary record deleted successfully!"
- ✅ Remaining records still visible

**Test Status:** ___________

---

### 4.5 Test Net Salary Calculation
**Steps:**
1. Create a salary record with:
   - Gross: 100,000
   - Deduction: 25,000
2. Verify calculated NetSalary

**Expected Result:**
- ✅ NetSalary = 100,000 - 25,000 = 75,000
- ✅ Formula is consistently applied

**Test Status:** ___________

---

## Test Scenario 5: Payroll Reports

### 5.1 Generate Monthly Report
**Steps:**
1. Navigate to Reports page
2. In "Monthly Payroll Report" section:
   - Select Month: `2025-01`
3. Click Generate Report

**Expected Result:**
- ✅ Report displays with columns:
  - First Name
  - Last Name
  - Position
  - Department
  - Net Salary (RWF)
- ✅ Shows all employees with 2025-01 salary records
- ✅ Net salaries match Salary page
- ✅ Employees sorted by last name

**Test Status:** ___________

---

### 5.2 Monthly Report Data Verification
**Steps:**
1. With month 2025-01 report displayed:
2. Verify each employee record:

**Expected Result:**
- ✅ Joshua Kananura, Senior Manager, Carwash, 280,000
- ✅ Jean Mukiza, Technician, Mechanic, 410,000
- ✅ Paul Niyonkuru, Driver, Stock, 195,000
- ✅ Alice Nyirahabineza, Admin, Admin Staff, 530,000
- ✅ Total of 4 employees shown

**Test Status:** ___________

---

### 5.3 Print Report
**Steps:**
1. With report displayed, click Print button
2. Print dialog opens
3. Save/Print the document

**Expected Result:**
- ✅ Print dialog appears
- ✅ Preview shows formatted report
- ✅ Can be saved as PDF or printed
- ✅ Report is readable and professional

**Test Status:** ___________

---

### 5.4 View Complete Salary History
**Steps:**
1. Navigate to Reports page
2. Scroll to "Complete Salary History" section
3. Observe the table

**Expected Result:**
- ✅ Shows all salary records from all months
- ✅ Columns:
  - Employee #, Name, Position, Department
  - Gross Salary, Deduction, Net Salary, Month
- ✅ Sorted by month (descending) then by last name
- ✅ All data from database is displayed

**Test Status:** ___________

---

## Test Scenario 6: UI/UX & Responsiveness

### 6.1 Navigation Menu
**Steps:**
1. Verify all menu items are accessible:
   - Employee
   - Department
   - Salary
   - Reports
   - Logout

**Expected Result:**
- ✅ All menu items visible in navigation bar
- ✅ Each link navigates to correct page
- ✅ Active page is highlighted (if styled)
- ✅ Responsive menu on mobile

**Test Status:** ___________

---

### 6.2 Form Validation
**Steps:**
1. Try submitting form with empty required fields
2. Example: Employee form without First Name

**Expected Result:**
- ✅ Browser shows validation message
- ✅ Form submission prevented
- ✅ Required fields marked

**Test Status:** ___________

---

### 6.3 Mobile Responsiveness
**Steps:**
1. Open application on mobile device or:
2. Use browser DevTools to test responsive view
3. Test at: 320px, 768px, 1024px widths

**Expected Result:**
- ✅ Layout adapts to screen size
- ✅ Forms stack properly on mobile
- ✅ Tables are readable (horizontal scroll if needed)
- ✅ Navigation is accessible on mobile
- ✅ Buttons are properly sized for touch

**Test Status:** ___________

---

### 6.4 Error Messages
**Steps:**
1. Trigger various error conditions:
   - Try to add employee without employee number
   - Try to create salary for non-existent employee
   - Disconnect database and try to fetch data

**Expected Result:**
- ✅ Clear error messages displayed
- ✅ User understands what went wrong
- ✅ Error messages are visible and readable
- ✅ User can recover (retry, correct input)

**Test Status:** ___________

---

## Test Scenario 7: Data Integrity

### 7.1 Database Relationships
**Steps:**
1. Create salary record for employee EMP001
2. Delete employee EMP001 (if delete was implemented)
3. Try to view salary records

**Expected Result:**
- ✅ Salary records maintain referential integrity
- ✅ No orphaned records
- ✅ Foreign key constraints work

**Test Status:** ___________

---

### 7.2 Decimal Values
**Steps:**
1. Create salary with various decimal amounts:
   - 300000.50
   - 20000.25
2. Verify calculation and display

**Expected Result:**
- ✅ Amounts correctly stored and displayed
- ✅ Calculations accurate with decimals
- ✅ Currency formatting consistent

**Test Status:** ___________

---

## Test Scenario 8: Performance

### 8.1 Large Dataset
**Steps:**
1. Add 50+ employees
2. Create salary records for all
3. Try to:
   - View all employees
   - View all salaries
   - Generate report

**Expected Result:**
- ✅ Pages load in reasonable time (<3 seconds)
- ✅ No freezing or lag
- ✅ Tables scrollable and responsive
- ✅ Pagination or lazy-loading (if implemented)

**Test Status:** ___________

---

### 8.2 Backend Response Time
**Steps:**
1. Monitor API requests in browser DevTools
2. Check Network tab for response times

**Expected Result:**
- ✅ GET requests: <500ms
- ✅ POST/PUT/DELETE requests: <1000ms
- ✅ No timeout errors

**Test Status:** ___________

---

## Summary Checklist

### Core Features
- [ ] Login/Logout works correctly
- [ ] Employees can be added and viewed
- [ ] Departments pre-loaded and displayable
- [ ] Salary records: Create, Read, Update, Delete
- [ ] Monthly reports generate correctly
- [ ] Print functionality works

### Data Validation
- [ ] Required fields validated
- [ ] Employee numbers are unique
- [ ] Department codes are unique
- [ ] Salaries linked to employees
- [ ] Net salary auto-calculated

### User Interface
- [ ] Forms are user-friendly
- [ ] Error messages are clear
- [ ] Navigation is intuitive
- [ ] Design is responsive
- [ ] Colors and layout are professional

### Backend/Database
- [ ] All tables created correctly
- [ ] Data persistence verified
- [ ] API endpoints responding correctly
- [ ] No console errors
- [ ] Database connections stable

### Deployment Ready
- [ ] All code is clean and commented
- [ ] No hardcoded passwords (except demo)
- [ ] Error handling implemented
- [ ] Logging is adequate
- [ ] README documentation complete

---

## Notes
- Date format: YYYY-MM-DD
- Month format: YYYY-MM
- Currency: Rwandan Francs (RWF)
- Demo login: admin/admin123

---

## Sign-off

**Tester Name:** ___________________________

**Date:** ___________________________

**Status:** ☐ Pass  ☐ Fail  ☐ Needs Review

**Comments:**
```
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
```
