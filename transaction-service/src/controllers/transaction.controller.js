/**
 * controllers/transaction.controller.js
 * Implements deposit, withdraw, transfer, transaction history, and the admin
 * all-transactions view. All balance mutations run inside a PostgreSQL
 * transaction (BEGIN/COMMIT) so partial updates are impossible.
 *
 * Ownership rule: every mutation verifies account.user_id === req.user.id
 * before touching any balance.
 */

const pool = require('../db/index');
const logger = require('../utils/logger');

// ── Deposit ──────────────────────────────────────────────────────────────────

async function deposit(req, res) {
  const { account_id, amount } = req.body;
  const userId = req.user.id;

  const client = await pool.connect();
  try {
    const accountResult = await client.query(
      'SELECT id, user_id, balance FROM accounts WHERE id = $1',
      [account_id]
    );

    const account = accountResult.rows[0];
    if (!account) {
      return res.status(404).json({ message: 'Account not found.' });
    }
    if (account.user_id !== userId) {
      return res.status(403).json({ message: 'Access denied. Account does not belong to you.' });
    }

    await client.query('BEGIN');

    const newBalance = parseFloat(account.balance) + parseFloat(amount);

    await client.query(
      'UPDATE accounts SET balance = $1 WHERE id = $2',
      [newBalance, account_id]
    );

    const txResult = await client.query(
      `INSERT INTO transactions (to_account_id, type, amount, balance_after)
       VALUES ($1, 'deposit', $2, $3)
       RETURNING id, type, amount, balance_after, created_at`,
      [account_id, amount, newBalance]
    );

    await client.query('COMMIT');

    const transaction = txResult.rows[0];
    logger.info('Deposit completed', { accountId: account_id, amount, userId });

    return res.status(200).json({
      message: 'Deposit successful',
      transaction
    });
  } catch (err) {
    await client.query('ROLLBACK');
    logger.error('Deposit error', { error: err.message, accountId: account_id, userId });
    return res.status(500).json({ message: 'Internal server error.' });
  } finally {
    client.release();
  }
}

// ── Withdraw ─────────────────────────────────────────────────────────────────

async function withdraw(req, res) {
  const { account_id, amount } = req.body;
  const userId = req.user.id;

  const client = await pool.connect();
  try {
    const accountResult = await client.query(
      'SELECT id, user_id, balance FROM accounts WHERE id = $1',
      [account_id]
    );

    const account = accountResult.rows[0];
    if (!account) {
      return res.status(404).json({ message: 'Account not found.' });
    }
    if (account.user_id !== userId) {
      return res.status(403).json({ message: 'Access denied. Account does not belong to you.' });
    }

    const currentBalance = parseFloat(account.balance);
    const withdrawAmount = parseFloat(amount);

    if (withdrawAmount > currentBalance) {
      logger.warn('Insufficient funds on withdrawal attempt', {
        accountId: account_id,
        userId,
        balance: currentBalance,
        requested: withdrawAmount
      });
      return res.status(400).json({ message: 'Insufficient funds.' });
    }

    await client.query('BEGIN');

    const newBalance = currentBalance - withdrawAmount;

    await client.query(
      'UPDATE accounts SET balance = $1 WHERE id = $2',
      [newBalance, account_id]
    );

    const txResult = await client.query(
      `INSERT INTO transactions (from_account_id, type, amount, balance_after)
       VALUES ($1, 'withdrawal', $2, $3)
       RETURNING id, type, amount, balance_after, created_at`,
      [account_id, amount, newBalance]
    );

    await client.query('COMMIT');

    const transaction = txResult.rows[0];
    logger.info('Withdrawal completed', { accountId: account_id, amount, userId });

    return res.status(200).json({
      message: 'Withdrawal successful',
      transaction
    });
  } catch (err) {
    await client.query('ROLLBACK');
    logger.error('Withdrawal error', { error: err.message, accountId: account_id, userId });
    return res.status(500).json({ message: 'Internal server error.' });
  } finally {
    client.release();
  }
}

// ── Transfer ─────────────────────────────────────────────────────────────────

async function transfer(req, res) {
  const { from_account_id, to_account_number, amount } = req.body;
  const userId = req.user.id;

  const client = await pool.connect();
  try {
    // Verify source account
    const sourceResult = await client.query(
      'SELECT id, user_id, account_number, balance FROM accounts WHERE id = $1',
      [from_account_id]
    );
    const source = sourceResult.rows[0];
    if (!source) {
      return res.status(404).json({ message: 'Source account not found.' });
    }
    if (source.user_id !== userId) {
      return res.status(403).json({ message: 'Access denied. Source account does not belong to you.' });
    }

    // Verify destination account exists before touching source balance
    const destResult = await client.query(
      'SELECT id, account_number FROM accounts WHERE account_number = $1',
      [to_account_number]
    );
    const destination = destResult.rows[0];
    if (!destination) {
      return res.status(404).json({ message: 'Destination account not found.' });
    }

    if (source.id === destination.id) {
      return res.status(400).json({ message: 'Cannot transfer to the same account.' });
    }

    const transferAmount = parseFloat(amount);
    const sourceBalance = parseFloat(source.balance);

    if (transferAmount > sourceBalance) {
      logger.warn('Insufficient funds on transfer attempt', {
        fromAccountId: from_account_id,
        userId,
        balance: sourceBalance,
        requested: transferAmount
      });
      return res.status(400).json({ message: 'Insufficient funds.' });
    }

    await client.query('BEGIN');

    const newSourceBalance = sourceBalance - transferAmount;

    await client.query(
      'UPDATE accounts SET balance = $1 WHERE id = $2',
      [newSourceBalance, source.id]
    );

    await client.query(
      'UPDATE accounts SET balance = balance + $1 WHERE id = $2',
      [transferAmount, destination.id]
    );

    const txResult = await client.query(
      `INSERT INTO transactions (from_account_id, to_account_id, type, amount, balance_after)
       VALUES ($1, $2, 'transfer', $3, $4)
       RETURNING id, type, amount, balance_after, created_at`,
      [source.id, destination.id, amount, newSourceBalance]
    );

    await client.query('COMMIT');

    const transaction = txResult.rows[0];
    logger.info('Transfer completed', {
      fromAccountId: source.id,
      toAccountId: destination.id,
      amount,
      userId
    });

    return res.status(200).json({
      message: 'Transfer successful',
      transaction: {
        id: transaction.id,
        type: transaction.type,
        amount: transaction.amount,
        from_account: source.account_number,
        to_account: destination.account_number,
        balance_after: transaction.balance_after,
        created_at: transaction.created_at
      }
    });
  } catch (err) {
    await client.query('ROLLBACK');
    logger.error('Transfer error', { error: err.message, fromAccountId: from_account_id, userId });
    return res.status(500).json({ message: 'Internal server error.' });
  } finally {
    client.release();
  }
}

// ── Transaction History ───────────────────────────────────────────────────────

async function getHistory(req, res) {
  const { accountId } = req.params;
  const userId = req.user.id;
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
  const typeFilter = req.query.type || null;
  const offset = (page - 1) * limit;

  try {
    // Verify the account exists and belongs to this user
    const accountResult = await pool.query(
      'SELECT id, user_id FROM accounts WHERE id = $1',
      [accountId]
    );
    const account = accountResult.rows[0];
    if (!account) {
      return res.status(404).json({ message: 'Account not found.' });
    }
    if (account.user_id !== userId) {
      return res.status(403).json({ message: 'Access denied. Account does not belong to you.' });
    }

    // Build query dynamically to allow optional type filter
    const conditions = ['(from_account_id = $1 OR to_account_id = $1)'];
    const params = [accountId];

    if (typeFilter) {
      params.push(typeFilter);
      conditions.push(`type = $${params.length}`);
    }

    const whereClause = conditions.join(' AND ');

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM transactions WHERE ${whereClause}`,
      params
    );
    const total = parseInt(countResult.rows[0].count);

    params.push(limit, offset);
    const dataResult = await pool.query(
      `SELECT id, type, amount, balance_after, created_at
       FROM transactions
       WHERE ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return res.status(200).json({
      transactions: dataResult.rows,
      pagination: { page, limit, total }
    });
  } catch (err) {
    logger.error('Get history error', { error: err.message, accountId, userId });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

// ── Admin: all transactions ───────────────────────────────────────────────────

async function adminGetAll(req, res) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required.' });
  }

  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
  const offset = (page - 1) * limit;

  try {
    const countResult = await pool.query('SELECT COUNT(*) FROM transactions');
    const total = parseInt(countResult.rows[0].count);

    const dataResult = await pool.query(
      `SELECT t.id, t.type, t.amount, t.balance_after, t.status, t.created_at,
              fa.account_number AS from_account_number,
              ta.account_number AS to_account_number
       FROM transactions t
       LEFT JOIN accounts fa ON t.from_account_id = fa.id
       LEFT JOIN accounts ta ON t.to_account_id   = ta.id
       ORDER BY t.created_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    logger.info('Admin fetched all transactions', { adminId: req.user.id, page, limit });

    return res.status(200).json({
      transactions: dataResult.rows,
      pagination: { page, limit, total }
    });
  } catch (err) {
    logger.error('Admin get all error', { error: err.message });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

module.exports = { deposit, withdraw, transfer, getHistory, adminGetAll };
