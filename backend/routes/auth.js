const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Signup
router.post('/signup', (req, res) => {
  const { name, email, password } = req.body;
  if(!name || !email || !password) return res.status(400).json({ message: 'All fields are required' });

  db.query('SELECT * FROM users WHERE email=?', [email], (err, result) => {
    if(err) return res.status(500).json({ message: 'Database error' });
    if(result.length > 0) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = bcrypt.hashSync(password, 10);
    db.query('INSERT INTO users (name,email,password) VALUES (?,?,?)',
      [name,email,hashedPassword],
      (err,result) => {
        if(err) return res.status(500).json({ message:'Database error' });
        res.json({ message: 'Signup successful' });
      }
    );
  });
});

// Login
router.post('/login', (req,res)=>{
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({ message:'All fields required' });

  db.query('SELECT * FROM users WHERE email=?', [email], (err, result)=>{
    if(err) return res.status(500).json({ message:'Login failed' });
    if(result.length === 0) return res.status(400).json({ message:'Invalid credentials' });

    const user = result[0];
    const isValid = bcrypt.compareSync(password, user.password);
    if(!isValid) return res.status(400).json({ message:'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn:'1d' });
    res.json({ message:'Login successful', token, user: { id: user.id, name:user.name, email:user.email } });
  });
});

module.exports = router;
