/**
 * controllers/auth.controller.js
 * Implements register, login, me, and logout handlers for the auth service.
 * Passwords are hashed with bcryptjs; sessions are stateless JWT-based.
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db/index');
const logger = require('../utils/logger');

const SALT_ROUNDS = 12;

async function register(req, res) {
  const { name, email, password, role } = req.body;

  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at`,
      [name, email, password_hash, role || 'customer']
    );

    const user = result.rows[0];
    logger.info('User registered', { userId: user.id, email: user.email, role: user.role });

    return res.status(201).json({
      message: 'User registered successfully',
      user
    });
  } catch (err) {
    logger.error('Register error', { error: err.message });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

async function login(req, res) {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
      [email]
    );

    const user = result.rows[0];
    if (!user) {
      logger.warn('Failed login — email not found', { email });
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      logger.warn('Failed login — wrong password', { email });
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });

    logger.info('User logged in', { userId: user.id, email: user.email });

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    logger.error('Login error', { error: err.message });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

async function me(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
      [req.user.id]
    );

    const user = result.rows[0];
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json(user);
  } catch (err) {
    logger.error('Me error', { error: err.message });
    return res.status(500).json({ message: 'Internal server error.' });
  }
}

function logout(req, res) {
  // JWT is stateless; invalidation is handled on the client by discarding the token.
  logger.info('User logged out', { userId: req.user.id });
  return res.status(200).json({ message: 'Logged out successfully' });
}

module.exports = { register, login, me, logout };
