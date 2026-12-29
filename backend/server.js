require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Pool } = require('pg');

const app = express();
app.use(helmet());
app.use(cors({ origin: 'https://deslandes1.github.io' }));
app.use(express.json({ limit: '2mb' }));
app.use(rateLimit({ windowMs: 60_000, max: 120 }));

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// ---- Auth (JWT) ----
const jwt = require('jsonwebtoken');
function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { return res.status(401).json({ error: 'Invalid token' }); }
}

// ---- Routes ----
app.use('/api/beneficiaries', auth, require('./routes/beneficiaries')(pool));
app.use('/api/disbursements', auth, require('./routes/disbursements')(pool));
app.use('/api/reconcile', auth, require('./routes/reconcile')(pool));

app.get('/api/health', (_req, res) => res.json({ ok: true, ts: new Date().toISOString() }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Jarvis SP API listening on :${PORT}`));
