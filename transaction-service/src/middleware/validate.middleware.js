/**
 * middleware/validate.middleware.js
 * Reads express-validator results and short-circuits the request with a 400
 * if any validation errors are present. Must be placed after validation chains.
 */

const { validationResult } = require('express-validator');

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg }))
    });
  }
  next();
}

module.exports = { handleValidationErrors };
