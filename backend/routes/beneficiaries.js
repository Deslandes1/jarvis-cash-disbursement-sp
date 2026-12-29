module.exports = (pool) => {
  const router = require('express').Router();

  router.get('/', async (_req, res) => {
    const { rows } = await pool.query('SELECT * FROM beneficiaries ORDER BY id DESC');
    res.json(rows);
  });

  router.post('/', async (req, res) => {
    const { name, phone, department, provider, amount, no_id } = req.body;
    const token = no_id ? 'TKN-' + Math.random().toString(36).slice(2, 8).toUpperCase() : null;
    const { rows } = await pool.query(
      `INSERT INTO beneficiaries (name, phone, department, provider, amount, no_id, token)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, phone, department, provider, amount || 10000, !!no_id, token]
    );
    res.status(201).json(rows[0]);
  });

  return router;
};
