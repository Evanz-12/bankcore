/**
 * db/migrate.js
 * Runs the transaction_db schema migration: creates accounts and transactions
 * tables plus all three performance indexes if they do not already exist.
 * Execute with: npm run migrate
 */

require('dotenv').config();
const pool = require('./index');
const logger = require('../utils/logger');

const sql = `
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

  CREATE TABLE IF NOT EXISTS accounts (
    id             UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id        UUID          NOT NULL,
    account_number VARCHAR(10)   UNIQUE NOT NULL,
    account_type   VARCHAR(20)   NOT NULL DEFAULT 'savings'
                                 CHECK (account_type IN ('savings', 'current')),
    balance        NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    created_at     TIMESTAMP     DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id              UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
    from_account_id UUID          REFERENCES accounts(id),
    to_account_id   UUID          REFERENCES accounts(id),
    type            VARCHAR(20)   NOT NULL CHECK (type IN ('deposit', 'withdrawal', 'transfer')),
    amount          NUMERIC(15,2) NOT NULL,
    balance_after   NUMERIC(15,2) NOT NULL,
    status          VARCHAR(20)   NOT NULL DEFAULT 'success'
                                  CHECK (status IN ('success', 'failed')),
    created_at      TIMESTAMP     DEFAULT NOW()
  );

  CREATE INDEX IF NOT EXISTS idx_transactions_from_account ON transactions(from_account_id);
  CREATE INDEX IF NOT EXISTS idx_transactions_to_account   ON transactions(to_account_id);
  CREATE INDEX IF NOT EXISTS idx_transactions_created_at   ON transactions(created_at);
`;

async function migrate() {
  try {
    await pool.query(sql);
    logger.info('Migration complete — accounts and transactions tables ready');
    process.exit(0);
  } catch (err) {
    logger.error('Migration failed', { error: err.message });
    process.exit(1);
  }
}

migrate();
