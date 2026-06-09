/**
 * routes/account.routes.js
 * Account management routes — all protected with JWT authentication.
 * POST /accounts    — open a new bank account
 * GET  /accounts    — list all accounts for the authenticated user
 * GET  /accounts/:id — get a single account by UUID
 */

const { Router } = require('express');
const { body } = require('express-validator');
const { createAccount, getAccountById, getAllAccounts } = require('../controllers/account.controller');
const { authenticateToken } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validate.middleware');

const router = Router();

const createAccountValidation = [
  body('account_type')
    .optional()
    .isIn(['savings', 'current'])
    .withMessage('account_type must be savings or current')
];

router.post('/', authenticateToken, createAccountValidation, handleValidationErrors, createAccount);
router.get('/', authenticateToken, getAllAccounts);
router.get('/:id', authenticateToken, getAccountById);

module.exports = router;
