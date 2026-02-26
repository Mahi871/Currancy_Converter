const jwt = require('jsonwebtoken')
const HttpResponse = require('../utils/httpResponse')
const constants = require('../config/constants')

/**
 * Verify JWT Token Middleware
 * Extracts token from Authorization header and verifies it
 */
const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return HttpResponse.unauthorized(res, 'No token provided')
    }

    const decoded = jwt.verify(token, constants.JWT_SECRET)
    req.userId = decoded.userId
    req.userEmail = decoded.email
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return HttpResponse.unauthorized(res, 'Token expired')
    }
    return HttpResponse.unauthorized(res, constants.ERRORS.INVALID_TOKEN)
  }
}

module.exports = verifyToken
