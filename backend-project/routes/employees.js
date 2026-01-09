const pool = require('../config/database');
const express = require('express');
const router = express.Router();

// GET all employees
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [employees] = await connection.query('SELECT * FROM Employee');
    connection.release();
    res.json(employees);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ message: 'Error fetching employees', error: error.message });
  }
});

// GET single employee
router.get('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [employee] = await connection.query('SELECT * FROM Employee WHERE employeeNumber = ?', [req.params.id]);
    connection.release();
    
    if (employee.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    
    res.json(employee[0]);
  } catch (error) {
    console.error('Error fetching employee:', error);
    res.status(500).json({ message: 'Error fetching employee', error: error.message });
  }
});

// POST - Create new employee
router.post('/', async (req, res) => {
  try {
    const { employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode } = req.body;

    if (!employeeNumber || !FirstName || !LastName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const connection = await pool.getConnection();
    
    const query = `INSERT INTO Employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    const [result] = await connection.query(query, [employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode]);
    connection.release();
    
    res.status(201).json({ success: true, message: 'Employee created successfully', id: result.insertId });
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ success: false, message: 'Error creating employee', error: error.message });
  }
});

// PUT - Update employee
router.put('/:id', async (req, res) => {
  try {
    const { FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode } = req.body;
    const connection = await pool.getConnection();
    
    const query = `UPDATE Employee SET FirstName=?, LastName=?, Position=?, Address=?, Telephone=?, Gender=?, hiredDate=?, departmentCode=? 
                   WHERE employeeNumber=?`;
    
    await connection.query(query, [FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, departmentCode, req.params.id]);
    connection.release();
    
    res.json({ success: true, message: 'Employee updated successfully' });
  } catch (error) {
    console.error('Error updating employee:', error);
    res.status(500).json({ success: false, message: 'Error updating employee', error: error.message });
  }
});

module.exports = router;
