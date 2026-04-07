const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// In-memory score storage — resets on server restart
let scores = [];

// Middleware
app.use(cors());
app.use(express.json());

// Optional: serve the frontend from the same server
// Uncomment this if you want to serve index.html from here too:
// app.use(express.static('.'));

// ---- HEALTH ----
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', scores: scores.length });
});

// ---- GET SCORES ----
app.get('/api/scores', (req, res) => {
  res.json({ scores });
});

// ---- POST SCORE ----
app.post('/api/scores', (req, res) => {
  const { name, time } = req.body;

  // Validate name
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (!trimmedName) {
    return res.status(400).json({ error: 'Name is required' });
  }

  // Validate time
  if (typeof time !== 'number' || isNaN(time) || time <= 0) {
    return res.status(400).json({ error: 'Time must be a positive number' });
  }

  const score = {
    name: trimmedName,
    time,
    ts: Date.now(),
  };

  scores.push(score);
  scores.sort((a, b) => a.time - b.time);

  res.json({ success: true, score });
});

// ---- DELETE SCORES ----
app.delete('/api/scores', (req, res) => {
  scores = [];
  res.json({ success: true });
});

// Start server
app.listen(PORT, () => {
  console.log(`ZIP Game backend running at http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
