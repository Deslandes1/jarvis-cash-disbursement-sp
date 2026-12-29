module.exports = (pool) => {
  const router = require('express').Router();

  router.post('/run', async (_req, res) => {
    const { rows } = await pool.query(
      "SELECT * FROM transactions WHERE status = 'PENDING'"
    );
    let confirmed = 0;
    for (const tx of rows) {
      // In production: call adapter.status(tx.provider_ref)
      if (Math.random() < 0.5) {
        await pool.query(
          "UPDATE transactions SET status='SUCCESS', updated_at=NOW() WHERE id=$1",
          [tx.id]
        );
        confirmed++;
      }
    }
    res.json({ checked: rows.length, confirmed });
  });

  return router;
};
