require('dotenv').config();
const express     = require('express');
const cors        = require('cors');
const attractionsRouter = require('./routes/attractions');

const app  = express();
const PORT = process.env.PORT || 3333;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());                         // Enable CORS for all origins
app.use(express.json());                 // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ─── Routes ───────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Attraction API is running 🎡', version: '1.0.0' });
});

app.use('/attractions', attractionsRouter);

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {         // eslint-disable-line no-unused-vars
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ─── Start server (local only) ────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// ─── Export for Vercel (serverless) ──────────────────────────────────────────
module.exports = app;