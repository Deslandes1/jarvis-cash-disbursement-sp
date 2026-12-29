CREATE TABLE beneficiaries (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  department TEXT NOT NULL,
  provider TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL DEFAULT 10000,
  no_id BOOLEAN NOT NULL DEFAULT FALSE,
  token TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  ref TEXT UNIQUE NOT NULL,
  beneficiary_id INT REFERENCES beneficiaries(id),
  provider TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING', -- PENDING | SUCCESS | FAILED
  cycle TEXT,
  provider_ref TEXT,
  retried INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tx_provider_status ON transactions(provider, status);
CREATE INDEX idx_tx_cycle ON transactions(cycle);
