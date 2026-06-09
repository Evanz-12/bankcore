/**
 * routes/transaction.routes.js
 * Financial operation routes — all protected with JWT authentication.
 * POST /transactions/deposit              — credit funds to an account
 * POST /transactions/withdraw             — debit funds from an account
 * POST /transactions/transfer             — move funds between two accounts
 * GET  /transactions/history/:accountId   — paginated transaction history
 * GET  /transactions/admin/all            — all transactions (admin only)
 */

const { Router } = require('express');
const { body } = require('express-validator');
const {
  deposit,
  withdraw,
  transfer,
  getHistory,
  adminGetAll
} = require('../controllers/transaction.controller');
const { authenticateToken } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validate.middleware');

const router = Router();

const depositValidation = [
  body('account_id').isUUID().withMessage('account_id must be a valid UUID'),
  body('amount')
    .isFloat({ gt: 0 })
    .withMessage('amount must be greater than 0')
];

const withdrawValidation = [
  body('account_id').isUUID().withMessage('account_id must be a valid UUID'),
  body('amount')
    .isFloat({ gt: 0 })
    .withMessage('amount must be greater than 0')
];

const transferValidation = [
  body('from_account_id').isUUID().withMessage('from_account_id must be a valid UUID'),
  body('to_account_number')
    .isLength({ min: 10, max: 10 })
    .isNumeric()
    .withMessage('to_account_number must be a 10-digit number'),
  body('amount')
    .isFloat({ gt: 0 })
    .withMessage('amount must be greater than 0')
];

// admin/all must be declared before /:accountId to avoid route shadowing
router.get('/admin/all', authenticateToken, adminGetAll);

router.post('/deposit',  authenticateToken, depositValidation,  handleValidationErrors, deposit);
router.post('/withdraw', authenticateToken, withdrawValidation, handleValidationErrors, withdraw);
router.post('/transfer', authenticateToken, transferValidation, handleValidationErrors, transfer);
router.get('/history/:accountId', authenticateToken, getHistory);

module.exports = router;
