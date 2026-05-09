const router = require('express').Router();
const db = require('../config/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM tasks', (err, data) => {
    res.json(data);
  });
});

router.post('/', (req, res) => {
  const { title, description, category, priority, deadline } = req.body;

  db.query(
    'INSERT INTO tasks (title,description,category,priority,deadline) VALUES (?,?,?,?,?)',
    [title, description, category, priority, deadline],
    () => res.json({ success: true })
  );
});

module.exports = router;