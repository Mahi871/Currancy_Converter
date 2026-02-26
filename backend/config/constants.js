// API Configuration Constants
module.exports = {
  // API URLs
  EXCHANGE_RATE_API: process.env.EXCHANGE_RATE_API_URL || 'https://api.exchangerate-api.com/v4/latest',
  COINGECKO_API: process.env.COINGECKO_API_URL || 'https://api.coingecko.com/api/v3',

  // Cache TTL (in seconds)
  CURRENCY_CACHE_TTL: parseInt(process.env.CURRENCY_CACHE_TTL || '600'),
  CRYPTO_CACHE_TTL: parseInt(process.env.CRYPTO_CACHE_TTL || '300'),

  // JWT Configuration
  JWT_EXPIRY: '7d',
  JWT_SECRET: process.env.JWT_SECRET || 'your_secret_key_change_in_production',

  // Pagination
  DEFAULT_PAGE_SIZE: 50,
  MAX_PAGE_SIZE: 250,

  // Rate Limiting
  RATE_LIMIT_WINDOW: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  RATE_LIMIT_MAX: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '1000'),

  // Server
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Crypto Market
  TOP_CRYPTOS_LIMIT: 50,
  SEARCH_RESULTS_LIMIT: 20,

  // Alert Types
  ALERT_TYPES: {
    ABOVE: 'above',
    BELOW: 'below',
    CHANGE: 'change',
  },

  // HTTP Methods
  METHODS: {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
    PATCH: 'PATCH',
  },

  // Error Messages
  ERRORS: {
    UNAUTHORIZED: 'Unauthorized - Invalid or missing token',
    FORBIDDEN: 'Forbidden - Access denied',
    NOT_FOUND: 'Resource not found',
    VALIDATION_ERROR: 'Validation failed',
    SERVER_ERROR: 'Internal server error',
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_EXISTS: 'User already exists',
    INVALID_TOKEN: 'Invalid or expired token',
  },

  // Success Messages
  SUCCESS: {
    CREATED: 'Resource created successfully',
    UPDATED: 'Resource updated successfully',
    DELETED: 'Resource deleted successfully',
    FETCHED: 'Resource fetched successfully',
  },
}
