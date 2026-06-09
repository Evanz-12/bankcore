/**
 * middleware/auth.middleware.js
 * Verifies the JWT from the Authorization header and attaches the decoded
 * payload to req.user. Rejects requests with missing or invalid tokens.
 */

const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    logger.warn('Invalid token attempt', { error: err.message });
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
}

module.exports = { authenticateToken };
