const MonCashAdapter = require('../adapters/moncash');
const NatcashAdapter = require('../adapters/natcash');

const adapters = {
  MonCash: new MonCashAdapter(),
  Natcash: new NatcashAdapter()
  // KESPAM / LeLevier / WesternUnion adapters added the same way
};

module.exports = (pool) => {
  const router = require('express').Router();

  router.post('/run', async (req, res) => {
    const { cycle, amount } = req.body;
    const { rows: bens } = await pool.query(
      "SELECT * FROM beneficiaries WHERE status = 'PENDING'"
    );
    const results = [];

    for (const b of bens) {
      const ref = 'TX-' + Date.now().toString(36).toUpperCase() + '-' +
                  Math.random().toString(36).slice(2, 6).toUpperCase();
      const adapter = adapters[b.provider];
      let status = 'FAILED', providerRef = null;

      if (adapter) {
        try {
          const r = await adapter.send(b.phone, amount || b.amount, ref);
          status = r.status; providerRef = r.providerRef;
        } catch (e) {
          console.error('Adapter error', b.provider, e.message);
        }
      }

      await pool.query(
        `INSERT INTO transactions (ref, beneficiary_id, provider, amount, status, cycle, provider_ref)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [ref, b.id, b.provider, amount || b.amount, status, cycle, providerRef]
      );
      await pool.query(
        'UPDATE beneficiaries SET status = $1 WHERE id = $2',
        [status === 'SUCCESS' ? 'PAID' : 'FAILED', b.id]
      );
      results.push({ ref, beneficiary: b.name, provider: b.provider, status });
    }

    res.json({ cycle, total: results.length, results });
  });

  return router;
};
