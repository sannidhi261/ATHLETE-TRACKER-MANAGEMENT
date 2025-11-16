const express = require('express');
const router = express.Router();
const db = require('../db');

// Add Diet Plan
router.post('/add', (req, res) => {
  const { calories, protein, workoutPlan } = req.body;

  if (!calories || !protein || !workoutPlan)
    return res.status(400).json({ message: 'All fields are required' });

  const query = 'INSERT INTO dietplans (calories, protein, workoutPlan) VALUES (?, ?, ?)';
  db.query(query, [calories, protein, workoutPlan], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json({ message: 'Diet plan added successfully' });
  });
});

// Get all Diet Plans
router.get('/all', (req, res) => {
  db.query('SELECT * FROM dietplans', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
});

module.exports = router;
