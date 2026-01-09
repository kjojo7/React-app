#!/bin/bash

# EPMS Installation Script for Mac/Linux
# This script automates the setup process

echo "=========================================="
echo "Employee Payroll Management System (EPMS)"
echo "Automated Installation Script"
echo "=========================================="
echo ""

# Check Node.js
echo "STEP 1: Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
node --version
npm --version

# Install Backend
echo ""
echo "STEP 2: Installing Backend Dependencies..."
cd backend-project
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Backend installation failed!"
    exit 1
fi
cd ..

# Install Frontend
echo ""
echo "STEP 3: Installing Frontend Dependencies..."
cd frontend-project
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend installation failed!"
    exit 1
fi
cd ..

# Complete
echo ""
echo "=========================================="
echo "Installation Complete!"
echo "=========================================="
echo ""
echo "NEXT STEPS:"
echo ""
echo "1. Import the database schema:"
echo "   mysql -u root -p < backend-project/database-schema.sql"
echo ""
echo "2. Start Backend (Terminal 1):"
echo "   cd backend-project && npm start"
echo ""
echo "3. Start Frontend (Terminal 2):"
echo "   cd frontend-project && npm start"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "5. Login with:"
echo "   Username: admin"
echo "   Password: admin123"
echo ""
echo "For detailed instructions, see QUICK_START.md"
echo "=========================================="
echo ""
