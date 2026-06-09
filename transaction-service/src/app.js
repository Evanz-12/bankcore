/**
 * app.js
 * Express application entry point for the transaction service.
 * Configures CORS, JSON body parsing, account and transaction routes,
 * a health check endpoint, and a global error handler, then listens
 * on the PORT defined in environment variables.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const accountRoutes = require('./routes/account.routes');
const transactionRoutes = require('./routes/transaction.routes');
const logger = require('./utils/logger');

const app = express();
const PORT = process.env.PORT || 4002;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) =>
  res.status(200).json({ status: 'ok', service: 'transaction-service' })
);

app.use('/accounts', accountRoutes);
app.use('/transactions', transactionRoutes);

// Global error handler — catches anything forwarded with next(err)
app.use((err, _req, res, _next) => {
  logger.error('Unhandled error', { error: err.message, stack: err.stack });
  res.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
  logger.info(`Transaction service running on port ${PORT}`);
});

module.exports = app;
