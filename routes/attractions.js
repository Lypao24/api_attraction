const express = require('express');
const router  = express.Router();
const pool    = require('../db');

// ─── GET all attractions ───────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM attractions ORDER BY created_at DESC'
    );
    res.status(200).json(rows);
  } catch (err) {
    console.error('GET /attractions error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── GET attraction by id ──────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM attractions WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Attraction not found' });
    }
    res.status(200).json(rows[0]);
  } catch (err) {
    console.error('GET /attractions/:id error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── POST create attraction ────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  const { name, detail, coverimage, latitude, longitude, likes } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Field "name" is required' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO attractions (name, detail, coverimage, latitude, longitude, likes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        detail      ?? null,
        coverimage  ?? null,
        latitude    ?? null,
        longitude   ?? null,
        likes       ?? 0,
      ]
    );

    const [rows] = await pool.query(
      'SELECT * FROM attractions WHERE id = ?',
      [result.insertId]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('POST /attractions error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── PUT update attraction ─────────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  const { name, detail, coverimage, latitude, longitude, likes } = req.body;

  try {
    // Check existence first
    const [existing] = await pool.query(
      'SELECT id FROM attractions WHERE id = ?',
      [req.params.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Attraction not found' });
    }

    await pool.query(
      `UPDATE attractions
       SET name       = COALESCE(?, name),
           detail     = COALESCE(?, detail),
           coverimage = COALESCE(?, coverimage),
           latitude   = COALESCE(?, latitude),
           longitude  = COALESCE(?, longitude),
           likes      = COALESCE(?, likes)
       WHERE id = ?`,
      [
        name       ?? null,
        detail     ?? null,
        coverimage ?? null,
        latitude   ?? null,
        longitude  ?? null,
        likes      ?? null,
        req.params.id,
      ]
    );

    const [rows] = await pool.query(
      'SELECT * FROM attractions WHERE id = ?',
      [req.params.id]
    );
    res.status(200).json(rows[0]);
  } catch (err) {
    console.error('PUT /attractions/:id error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─── DELETE attraction ─────────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const [existing] = await pool.query(
      'SELECT id FROM attractions WHERE id = ?',
      [req.params.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Attraction not found' });
    }

    await pool.query('DELETE FROM attractions WHERE id = ?', [req.params.id]);
    res.status(200).json({ message: 'Attraction deleted successfully' });
  } catch (err) {
    console.error('DELETE /attractions/:id error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;