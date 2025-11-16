// backend/routes/matches.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// Add a new match
router.post('/add', (req, res) => {
  const { matchPlayed, performance, injuryHappened } = req.body;

  if (!matchPlayed || !performance || !injuryHappened) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  db.query(
    'INSERT INTO matches (matchPlayed, performance, injuryHappened) VALUES (?, ?, ?)',
    [matchPlayed, performance, injuryHappened],
    (err, result) => {
      if (err) {
        console.error('DB Insert Error:', err);
        return res.status(500).json({ message: 'Submission failed', error: err });
      }
      res.json({ message: 'Match added successfully' });
    }
  );
});

// Get all matches
router.get('/', (req, res) => {
  db.query('SELECT * FROM matches ORDER BY id DESC', (err, results) => {
    if (err) {
      console.error('DB Fetch Error:', err);
      return res.status(500).json({ message: 'Failed to fetch matches', error: err });
    }
    res.json(results);
  });
});

module.exports = router;
