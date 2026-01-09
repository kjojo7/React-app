const pool = require('../config/database');
const express = require('express');
const router = express.Router();

// GET all departments
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [departments] = await connection.query('SELECT * FROM Department');
    connection.release();
    res.json(departments);
  } catch (error) {
    console.error('Error fetching departments:', error);
    res.status(500).json({ message: 'Error fetching departments', error: error.message });
  }
});

// GET single department
router.get('/:code', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [department] = await connection.query('SELECT * FROM Department WHERE DepartmentCode = ?', [req.params.code]);
    connection.release();
    
    if (department.length === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    
    res.json(department[0]);
  } catch (error) {
    console.error('Error fetching department:', error);
    res.status(500).json({ message: 'Error fetching department', error: error.message });
  }
});

// POST - Create new department
router.post('/', async (req, res) => {
  try {
    const { DepartmentCode, DepartmentName, GrossSalary, TotalDeduction } = req.body;

    if (!DepartmentCode || !DepartmentName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const connection = await pool.getConnection();
    
    const query = `INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) 
                   VALUES (?, ?, ?, ?)`;
    
    const [result] = await connection.query(query, [DepartmentCode, DepartmentName, GrossSalary || 0, TotalDeduction || 0]);
    connection.release();
    
    res.status(201).json({ success: true, message: 'Department created successfully', code: DepartmentCode });
  } catch (error) {
    console.error('Error creating department:', error);
    res.status(500).json({ success: false, message: 'Error creating department', error: error.message });
  }
});

module.exports = router;
