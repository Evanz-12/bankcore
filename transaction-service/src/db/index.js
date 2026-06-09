/**
 * db/index.js
 * PostgreSQL connection pool for the transaction service.
 * Exports the pool for regular queries and use with pool.connect()
 * when a transactional client is needed (BEGIN/COMMIT/ROLLBACK).
 */

const { Pool } = require('pg');
const logger = require('../utils/logger');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

pool.on('error', (err) => {
  logger.error('Unexpected PostgreSQL pool error', { error: err.message });
});

module.exports = pool;
