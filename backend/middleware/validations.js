const validator = require('validator')
const HttpResponse = require('../utils/httpResponse')

/**
 * Validation Middleware and Helpers
 */
const Validator = {
  // Email validation
  validateEmail: (email) => {
    return validator.isEmail(email)
  },

  // Password validation (min 6 chars)
  validatePassword: (password) => {
    return password && password.length >= 6
  },

  // Validate required fields
  validateRequired: (fields, data) => {
    const missing = fields.filter((field) => !data[field])
    return {
      isValid: missing.length === 0,
      missing,
    }
  },

  // Validate number range
  validateRange: (value, min, max) => {
    const num = parseFloat(value)
    return num >= min && num <= max
  },

  // Validate alert type
  validateAlertType: (type) => {
    return ['above', 'below', 'change'].includes(type)
  },

  // Validate crypto ID format
  validateCryptoId: (cryptoId) => {
    return validator.isSlug(cryptoId) || validator.isAlphanumeric(cryptoId)
  },

  // Validate currency code (3 letters)
  validateCurrencyCode: (code) => {
    return /^[A-Z]{3}$/.test(code)
  },
}

/**
 * Middleware: Validate user registration
 */
const validateRegister = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return HttpResponse.badRequest(res, 'Email and password are required')
  }

  if (!Validator.validateEmail(email)) {
    return HttpResponse.badRequest(res, 'Invalid email format')
  }

  if (!Validator.validatePassword(password)) {
    return HttpResponse.badRequest(res, 'Password must be at least 6 characters')
  }

  next()
}

/**
 * Middleware: Validate user login
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return HttpResponse.badRequest(res, 'Email and password are required')
  }

  if (!Validator.validateEmail(email)) {
    return HttpResponse.badRequest(res, 'Invalid email format')
  }

  next()
}

/**
 * Middleware: Validate currency conversion
 */
const validateCurrencyConvert = (req, res, next) => {
  const { from, to, amount } = req.body

  if (!from || !to || !amount) {
    return HttpResponse.badRequest(res, 'from, to, and amount are required')
  }

  if (!Validator.validateCurrencyCode(from) || !Validator.validateCurrencyCode(to)) {
    return HttpResponse.badRequest(res, 'Invalid currency code format')
  }

  if (isNaN(amount) || amount <= 0) {
    return HttpResponse.badRequest(res, 'Amount must be a positive number')
  }

  next()
}

module.exports = {
  Validator,
  validateRegister,
  validateLogin,
  validateCurrencyConvert,
}
