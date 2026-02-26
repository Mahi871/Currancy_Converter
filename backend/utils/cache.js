const NodeCache = require('node-cache')

// Initialize cache with standard TTL
const cache = new NodeCache({ stdTTL: 600 })

module.exports = {
  // Set cache value
  set: (key, value, ttl = 600) => {
    cache.set(key, value, ttl)
  },

  // Get cache value
  get: (key) => {
    return cache.get(key)
  },

  // Delete cache key
  del: (key) => {
    cache.del(key)
  },

  // Delete all cache
  flush: () => {
    cache.flushAll()
  },

  // Get cache stats
  getStats: () => {
    return cache.getStats()
  },

  // Check if key exists
  has: (key) => {
    return cache.has(key)
  },

  // Get all keys
  keys: () => {
    return cache.keys()
  },
}
