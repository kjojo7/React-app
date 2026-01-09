const pool = require('../config/database');
const express = require('express');
const router = express.Router();

// GET monthly payroll report
router.get('/monthly/:month', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [report] = await connection.query(`
      SELECT 
        e.FirstName,
        e.LastName,
        e.Position,
        d.DepartmentName,
        s.NetSalary,
        s.month
      FROM Salary s
      JOIN Employee e ON s.employeeNumber = e.employeeNumber
      JOIN Department d ON e.departmentCode = d.DepartmentCode
      WHERE s.month = ?
      ORDER BY e.LastName, e.FirstName
    `, [req.params.month]);
    connection.release();
    
    res.json(report);
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({ message: 'Error generating report', error: error.message });
  }
});

// GET all salary data for reports
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [data] = await connection.query(`
      SELECT 
        e.employeeNumber,
        e.FirstName,
        e.LastName,
        e.Position,
        d.DepartmentName,
        s.GrossSalary,
        s.TotalDeduction,
        s.NetSalary,
        s.month
      FROM Salary s
      JOIN Employee e ON s.employeeNumber = e.employeeNumber
      JOIN Department d ON e.departmentCode = d.DepartmentCode
      ORDER BY s.month DESC, e.LastName, e.FirstName
    `);
    connection.release();
    
    res.json(data);
  } catch (error) {
    console.error('Error fetching report data:', error);
    res.status(500).json({ message: 'Error fetching report data', error: error.message });
  }
});

module.exports = router;
