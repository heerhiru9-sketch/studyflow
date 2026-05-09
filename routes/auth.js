const router = require('express').Router();
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    'INSERT INTO users (name,email,password) VALUES (?,?,?)',
    [name, email, hash],
    (err, result) => {
      if (err) return res.status(400).json({ message: 'User exists' });

      const token = jwt.sign({ id: result.insertId }, 'secret');

      res.json({
        success: true,
        token,
        user: { id: result.insertId, name, email }
      });
    }
  );
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email=?', [email], async (err, result) => {
    if (!result.length) return res.status(400).json({ message: 'Invalid email' });

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(400).json({ message: 'Wrong password' });

    const token = jwt.sign({ id: user.id }, 'secret');

    res.json({
      success: true,
      token,
      user
    });
  });
});

module.exports = router;