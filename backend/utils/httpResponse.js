// Standardized HTTP Response Helper
class HttpResponse {
  static success(res, data, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      status: 'success',
      message,
      data,
      timestamp: new Date().toISOString(),
    })
  }

  static error(res, message = 'Error', statusCode = 400, errors = null) {
    return res.status(statusCode).json({
      status: 'error',
      message,
      ...(errors && { errors }),
      timestamp: new Date().toISOString(),
    })
  }

  static created(res, data, message = 'Resource created') {
    return this.success(res, data, message, 201)
  }

  static badRequest(res, message = 'Bad Request', errors = null) {
    return this.error(res, message, 400, errors)
  }

  static unauthorized(res, message = 'Unauthorized') {
    return this.error(res, message, 401)
  }

  static forbidden(res, message = 'Forbidden') {
    return this.error(res, message, 403)
  }

  static notFound(res, message = 'Not Found') {
    return this.error(res, message, 404)
  }

  static conflict(res, message = 'Conflict') {
    return this.error(res, message, 409)
  }

  static serverError(res, message = 'Internal Server Error') {
    return this.error(res, message, 500)
  }

  static paginated(res, data, page, pageSize, total, message = 'Success') {
    return res.status(200).json({
      status: 'success',
      message,
      data,
      pagination: {
        page: parseInt(page),
        pageSize: parseInt(pageSize),
        total,
        totalPages: Math.ceil(total / pageSize),
      },
      timestamp: new Date().toISOString(),
    })
  }
}

module.exports = HttpResponse
