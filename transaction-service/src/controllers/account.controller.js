/**
 * controllers/account.controller.js
 * Handles bank account lifecycle: creation, lookup by id, and listing all
 * accounts for the authenticated user. Every operation enforces user ownership —
 * a user can never read or modify another user's accounts.
 */

const pool = require('../db/index');
const logger = require('../utils/logger');

// Returns a random 10-digit string, e.g. "4072938561".
// The DB UNIQUE constraint is the authoritative uniqueness guard.
function generateAccountNumber() {
  return String(Math.floor(1000000000 + Math.random() * 9000000000));
}

async function createAccount(req, res) {
  const { account_type } = req.body;
  const userId = req.user.id;

  // Retry once on the rare chance of an account_number collision
  let attempts = 0;
  while (attempts < 3) {
    const accountNumber = generateAccountNumber();
    try {
      const result = await pool.query(
        `INSERT INTO accounts (user_id, account_number, account_type)
         VALUES ($1, $2, $3)
         RETURNING id, user_id, account_number, account_type, balance, created_at`,
        [userId, accountNumber, account_type || 'savings']
      );

      const account = result.rows[0];
      logger.info('Account created', {
        accountId: account.id,
        userId,
        accountType: account.account_type
      });

      return res.status(201).json({
        message: 'Account created successfully',
        account
      });
    } catch (err) {
      // 23505 = unique_violation — account_number collision, retry
      if (err.code === '23505' && attempts < 2) {
        attempts++;
        continue;
      }
      logger.error('Create account error', { error: err.message, userId });
      return res.status(500).json({ message: 'Internal server error.' });
    }
  }
}

async function getAccountById(req, res) {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      'SELECT id, user_id, account_number, account_type, balance, created_at FROM accounts WHERE id = $1',
      [id]
    );

    const account = result.rows[0];
    if (!account) {
      return res.status(404).json({ message: 'Account not found.' });
    }

    if (account.user_id !== userId) {
      return res.status(403).json({ message: 'Access denied. Account does not belong to you.' });
    }

    return res.status(200).json(account);
  } catch (err) {
    logger.error('Get account error', { error: err.message, accountId: id, userId });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

async function getAllAccounts(req, res) {
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT id, account_number, account_type, balance
       FROM accounts
       WHERE user_id = $1
       ORDER BY created_at ASC`,
      [userId]
    );

    return res.status(200).json({ accounts: result.rows });
  } catch (err) {
    logger.error('Get all accounts error', { error: err.message, userId });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

module.exports = { createAccount, getAccountById, getAllAccounts };
