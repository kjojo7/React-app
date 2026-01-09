const pool = require('../config/database');
const express = require('express');
const router = express.Router();

// GET all salaries
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [salaries] = await connection.query(`
      SELECT s.*, e.FirstName, e.LastName, d.DepartmentName 
      FROM Salary s
      JOIN Employee e ON s.employeeNumber = e.employeeNumber
      JOIN Department d ON e.departmentCode = d.DepartmentCode
    `);
    connection.release();
    res.json(salaries);
  } catch (error) {
    console.error('Error fetching salaries:', error);
    res.status(500).json({ message: 'Error fetching salaries', error: error.message });
  }
});

// GET single salary
router.get('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [salary] = await connection.query(`
      SELECT s.*, e.FirstName, e.LastName, d.DepartmentName 
      FROM Salary s
      JOIN Employee e ON s.employeeNumber = e.employeeNumber
      JOIN Department d ON e.departmentCode = d.DepartmentCode
      WHERE s.salaryId = ?
    `, [req.params.id]);
    connection.release();
    
    if (salary.length === 0) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    
    res.json(salary[0]);
  } catch (error) {
    console.error('Error fetching salary:', error);
    res.status(500).json({ message: 'Error fetching salary', error: error.message });
  }
});

// POST - Create new salary record
router.post('/', async (req, res) => {
  try {
    const { employeeNumber, GrossSalary, TotalDeduction, month } = req.body;

    if (!employeeNumber || !month) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Calculate NetSalary
    const NetSalary = GrossSalary - TotalDeduction;

    const connection = await pool.getConnection();
    
    const query = `INSERT INTO Salary (employeeNumber, GrossSalary, TotalDeduction, NetSalary, month) 
                   VALUES (?, ?, ?, ?, ?)`;
    
    const [result] = await connection.query(query, [employeeNumber, GrossSalary, TotalDeduction, NetSalary, month]);
    connection.release();
    
    res.status(201).json({ success: true, message: 'Salary record created successfully', id: result.insertId });
  } catch (error) {
    console.error('Error creating salary:', error);
    res.status(500).json({ success: false, message: 'Error creating salary', error: error.message });
  }
});

// PUT - Update salary record
router.put('/:id', async (req, res) => {
  try {
    const { GrossSalary, TotalDeduction, month } = req.body;

    // Calculate NetSalary
    const NetSalary = GrossSalary - TotalDeduction;

    const connection = await pool.getConnection();
    
    const query = `UPDATE Salary SET GrossSalary=?, TotalDeduction=?, NetSalary=?, month=? 
                   WHERE salaryId=?`;
    
    const [result] = await connection.query(query, [GrossSalary, TotalDeduction, NetSalary, month, req.params.id]);
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    
    res.json({ success: true, message: 'Salary updated successfully' });
  } catch (error) {
    console.error('Error updating salary:', error);
    res.status(500).json({ success: false, message: 'Error updating salary', error: error.message });
  }
});

// DELETE - Delete salary record
router.delete('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM Salary WHERE salaryId=?', [req.params.id]);
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    
    res.json({ success: true, message: 'Salary record deleted successfully' });
  } catch (error) {
    console.error('Error deleting salary:', error);
    res.status(500).json({ success: false, message: 'Error deleting salary', error: error.message });
  }
});

module.exports = router;
