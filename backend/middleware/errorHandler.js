const HttpResponse = require('../utils/httpResponse')
const Logger = require('../utils/logger')

/**
 * Global Error Handler Middleware
 * Catches and formats all errors
 */
const errorHandler = (err, req, res, next) => {
  Logger.error('Error occurred', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  })

  // Validation Errors
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message)
    return HttpResponse.badRequest(res, 'Validation failed', messages)
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError') {
    return HttpResponse.unauthorized(res, 'Invalid token')
  }

  // Duplicate Key Error (MongoDB)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0]
    return HttpResponse.conflict(res, `${field} already exists`)
  }

  // Default Server Error
  return HttpResponse.serverError(res, err.message || 'Internal Server Error')
}

module.exports = errorHandler
