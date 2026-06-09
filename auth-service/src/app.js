/**
 * app.js
 * Express application entry point for the auth service.
 * Configures CORS, JSON body parsing, routes, and a global error handler,
 * then starts listening on the PORT defined in environment variables.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const logger = require('./utils/logger');

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.status(200).json({ status: 'ok', service: 'auth-service' }));

// Routes mounted at / because nginx strips the /auth/ prefix before forwarding.
// Direct access (no proxy): http://localhost:4001/register etc.
// Through nginx: http://host/auth/register → stripped to /register → matches here.
app.use('/', authRoutes);

// Global error handler — catches anything that reaches here with next(err)
app.use((err, _req, res, _next) => {
  logger.error('Unhandled error', { error: err.message, stack: err.stack });
  res.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
  logger.info(`Auth service running on port ${PORT}`);
});

module.exports = app;
