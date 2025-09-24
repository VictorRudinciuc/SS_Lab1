const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.userId = user.id;
    req.isAdmin = user.isAdmin;
    next();
  });
}

router.get('/', authenticate, async (req, res) => {
  if (!req.isAdmin) return res.status(403).json({ error: 'Acces interzis' });
  try {
    const result = await pool.query(
      `SELECT id, user_id, action, created_at
       FROM logs ORDER BY created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Eroare server' });
  }
});

module.exports = router;
