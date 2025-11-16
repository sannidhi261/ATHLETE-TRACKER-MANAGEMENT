const express = require('express');
const router = express.Router();
const db = require('../db'); // import db.js

// Add a coach
router.post('/add', (req, res) => {
  const { name, experience, expertise } = req.body;

  if (!name || !experience || !expertise) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = 'INSERT INTO coaches (name, experience, expertise) VALUES (?, ?, ?)';
  db.query(sql, [name, experience, expertise], (err, result) => {
    if (err) {
      console.error('DB Insert Error:', err); // log full error
      return res.status(500).json({ message: 'Database error', error: err });
    }
    res.json({ message: 'Coach added successfully' });
  });
});

// Get all coaches
router.get('/all', (req, res) => {
  db.query('SELECT * FROM coaches', (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(result);
  });
});

module.exports = router;
