const axios = require('axios')
const cache = require('../utils/cache')
const HttpResponse = require('../utils/httpResponse')
const Logger = require('../utils/logger')
const constants = require('../config/constants')

/**
 * Currency Controller
 * Handles all currency conversion operations
 */

class CurrencyController {
  /**
   * Get exchange rates from cache or API
   */
  static async getExchangeRates(from, to) {
    try {
      const cacheKey = `rates_${from}_${to}`
      const cached = cache.get(cacheKey)

      if (cached) {
        Logger.debug('Cache hit for exchange rates', { from, to })
        return cached
      }

      const url = `${constants.EXCHANGE_RATE_API}/${from}`
      const response = await axios.get(url)

      const targets = to.split(',')
      const rates = {}
      targets.forEach((target) => {
        rates[target.trim()] = response.data.rates[target.trim()]
      })

      const result = { from, rates }
      cache.set(cacheKey, result, constants.CURRENCY_CACHE_TTL)

      return result
    } catch (error) {
      Logger.error('Error fetching exchange rates', error)
      throw new Error('Failed to fetch exchange rates')
    }
  }

  /**
   * Get all available currencies
   */
  static async getAllCurrencies() {
    try {
      const cacheKey = 'all_currencies'
      const cached = cache.get(cacheKey)

      if (cached) {
        Logger.debug('Cache hit for currencies list')
        return cached
      }

      const url = `${constants.EXCHANGE_RATE_API}/USD`
      const response = await axios.get(url)

      const result = { currencies: response.data.rates }
      cache.set(cacheKey, result, constants.CURRENCY_CACHE_TTL)

      return result
    } catch (error) {
      Logger.error('Error fetching currencies', error)
      throw new Error('Failed to fetch currencies')
    }
  }

  /**
   * Convert currency amount
   */
  static async convertCurrency(from, to, amount) {
    try {
      const rates = await this.getExchangeRates(from, to)
      const rate = rates.rates[to]

      if (!rate) {
        throw new Error(`Currency ${to} not found`)
      }

      const convertedAmount = (amount * rate).toFixed(2)

      return {
        from,
        to,
        amount,
        convertedAmount: parseFloat(convertedAmount),
        rate,
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      Logger.error('Error converting currency', error)
      throw error
    }
  }

  /**
   * Clear currency cache
   */
  static clearCache() {
    const keys = cache.keys()
    const rateKeys = keys.filter((key) => key.startsWith('rates_') || key === 'all_currencies')

    rateKeys.forEach((key) => cache.del(key))
    Logger.info('Currency cache cleared', { clearedKeys: rateKeys.length })

    return { cleared: rateKeys.length }
  }
}

module.exports = CurrencyController
