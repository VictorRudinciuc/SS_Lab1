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