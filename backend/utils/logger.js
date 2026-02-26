// Logger Utility
const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG',
}

class Logger {
  static log(level, message, data = null) {
    const timestamp = new Date().toISOString()
    const logMessage = `[${timestamp}] [${level}] ${message}`

    if (data) {
      if (process.env.LOG_LEVEL === 'debug' || process.env.NODE_ENV === 'development') {
        console.log(logMessage, data)
      } else {
        console.log(logMessage)
      }
    } else {
      console.log(logMessage)
    }
  }

  static error(message, error = null) {
    this.log(LOG_LEVELS.ERROR, message, error)
  }

  static warn(message, data = null) {
    this.log(LOG_LEVELS.WARN, message, data)
  }

  static info(message, data = null) {
    this.log(LOG_LEVELS.INFO, message, data)
  }

  static debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      this.log(LOG_LEVELS.DEBUG, message, data)
    }
  }

  static api(method, endpoint, statusCode) {
    const timestamp = new Date().toISOString()
    console.log(`[${timestamp}] ${method} ${endpoint} - ${statusCode}`)
  }
}

module.exports = Logger
