@echo off
REM EPMS Installation Script for Windows
REM This script automates the setup process

echo ==========================================
echo Employee Payroll Management System (EPMS)
echo Automated Installation Script
echo ==========================================
echo.

echo.
echo STEP 1: Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
npm --version

echo.
echo STEP 2: Installing Backend Dependencies...
cd backend-project
call npm install
if errorlevel 1 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
cd ..

echo.
echo STEP 3: Installing Frontend Dependencies...
cd frontend-project
call npm install
if errorlevel 1 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
cd ..

echo.
echo ==========================================
echo Installation Complete!
echo ==========================================
echo.
echo NEXT STEPS:
echo.
echo 1. Import the database schema:
echo    - Open MySQL Workbench or Command Line
echo    - Run: mysql -u root -p < backend-project/database-schema.sql
echo.
echo 2. Start Backend (Terminal 1):
echo    cd backend-project
echo    npm start
echo.
echo 3. Start Frontend (Terminal 2):
echo    cd frontend-project
echo    npm start
echo.
echo 4. Open http://localhost:3000 in your browser
echo.
echo 5. Login with:
echo    Username: admin
echo    Password: admin123
echo.
echo For detailed instructions, see QUICK_START.md
echo ==========================================
echo.

pause
