/**
 * db/migrate.js
 * Runs the auth_db schema migration: creates the users table if it does not exist.
 * Execute with: npm run migrate
 */

require('dotenv').config();
const pool = require('./index');
const logger = require('../utils/logger');

const sql = `
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

  CREATE TABLE IF NOT EXISTS users (
    id           UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
    name         VARCHAR(100)  NOT NULL,
    email        VARCHAR(150)  UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role         VARCHAR(20)   NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    created_at   TIMESTAMP     DEFAULT NOW()
  );
`;

async function migrate() {
  try {
    await pool.query(sql);
    logger.info('Migration complete — users table ready');
    process.exit(0);
  } catch (err) {
    logger.error('Migration failed', { error: err.message });
    process.exit(1);
  }
}

migrate();
