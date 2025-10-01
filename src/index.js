require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth');
const progRoutes = require('./routes/programari');
const logsRoutes = require('./routes/logs'); 
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/programari', progRoutes);
app.use('/logs', logsRoutes); 
app.get('/', (req, res) => {
  res.send('Backend funcționează!');
});

app.listen(4000, () => {
  console.log('Server running on port 4000');
});

const pool = require('./db');

app.get('/debug-logs', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, user_id, action, created_at FROM logs ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('DEBUG /debug-logs error', err);
    res.status(500).json({ error: 'Eroare server.' });
  }
});

app.get('/search', async (req, res) => {
  const { nume } = req.query;

  if (!nume) {
    return res.status(400).json({ error: 'Te rog să furnizezi un nume.' });
  }

  try {
    const result = await pool.query(
      'SELECT id, nume, email FROM "user".register WHERE LOWER(nume) LIKE LOWER($1)',
      [`%${nume}%`]
    );
    const transformed = result.rows.map(user => ({
      ...user,
      nume: user.nume ? user.nume.toUpperCase() : null
    }));

    res.json(transformed);
  
  } catch (err) {
    console.error('Eroare la /search', err);
    res.status(500).json({ error: 'Eroare server.' });
  }
});