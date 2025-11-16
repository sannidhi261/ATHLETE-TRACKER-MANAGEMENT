// backend/routes/athletes.js
const express = require('express');
const router = express.Router();
const db = require('../db'); // Make sure db.js exports your MySQL connection

// Add new athlete
router.post('/add', (req, res) => {
    const { name, age, sport, achievements, monthly_test } = req.body;

    if (!name || !age || !sport || !achievements || !monthly_test) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const query = 'INSERT INTO athletes (name, age, sport, achievements, monthly_test) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [name, age, sport, achievements, monthly_test], (err, result) => {
        if (err) return res.status(500).json({ message: 'Database error', error: err });
        res.json({ message: 'Athlete added successfully' });
    });
});

// Get all athletes
router.get('/all', (req, res) => {
    db.query('SELECT * FROM athletes', (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error', error: err });
        res.json(results);
    });
});

module.exports = router;
