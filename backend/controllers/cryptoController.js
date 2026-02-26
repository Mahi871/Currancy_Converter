const axios = require('axios')
const cache = require('../utils/cache')
const HttpResponse = require('../utils/httpResponse')
const Logger = require('../utils/logger')
const constants = require('../config/constants')

/**
 * Cryptocurrency Controller
 * Handles all cryptocurrency data operations
 */

class CryptoController {
  /**
   * Get top cryptocurrencies by market cap
   */
  static async getMarketData(page = 1, perPage = 50) {
    try {
      const cacheKey = `market_${page}_${perPage}`
      const cached = cache.get(cacheKey)

      if (cached) {
        Logger.debug('Cache hit for market data', { page, perPage })
        return cached
      }

      const params = {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: Math.min(perPage, constants.MAX_PAGE_SIZE),
        page,
        sparkline: false,
      }

      const url = `${constants.COINGECKO_API}/coins/markets`
      const response = await axios.get(url, { params })

      const result = response.data.map((coin) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol.toUpperCase(),
        image: coin.image,
        price: coin.current_price,
        market_cap: coin.market_cap,
        market_cap_rank: coin.market_cap_rank,
        volume_24h: coin.total_volume,
        price_change_24h: coin.price_change_percentage_24h,
        circulating_supply: coin.circulating_supply,
        total_supply: coin.total_supply,
        ath: coin.ath,
        atl: coin.atl,
      }))

      cache.set(cacheKey, result, constants.CRYPTO_CACHE_TTL)
      return result
    } catch (error) {
      Logger.error('Error fetching market data', error)
      throw new Error('Failed to fetch cryptocurrency market data')
    }
  }

  /**
   * Get cryptocurrency details
   */
  static async getCryptoDetails(cryptoId) {
    try {
      const cacheKey = `crypto_${cryptoId}`
      const cached = cache.get(cacheKey)

      if (cached) {
        Logger.debug('Cache hit for crypto details', { cryptoId })
        return cached
      }

      const url = `${constants.COINGECKO_API}/coins/${cryptoId}`
      const response = await axios.get(url)

      const result = {
        id: response.data.id,
        name: response.data.name,
        symbol: response.data.symbol.toUpperCase(),
        description: response.data.description?.en || '',
        price: response.data.market_data?.current_price?.usd,
        market_cap: response.data.market_data?.market_cap?.usd,
        market_cap_rank: response.data.market_cap_rank,
        total_supply: response.data.market_data?.total_supply,
        circulating_supply: response.data.market_data?.circulating_supply,
        ath: response.data.market_data?.ath?.usd,
        atl: response.data.market_data?.atl?.usd,
        website: response.data.links?.homepage?.[0],
        image: response.data.image?.large,
      }

      cache.set(cacheKey, result, constants.CRYPTO_CACHE_TTL)
      return result
    } catch (error) {
      Logger.error('Error fetching crypto details', error)
      throw new Error(`Failed to fetch details for ${cryptoId}`)
    }
  }

  /**
   * Get cryptocurrency price chart data
   */
  static async getChartData(cryptoId, days = 30) {
    try {
      const cacheKey = `chart_${cryptoId}_${days}`
      const cached = cache.get(cacheKey)

      if (cached) {
        Logger.debug('Cache hit for chart data', { cryptoId, days })
        return cached
      }

      const url = `${constants.COINGECKO_API}/coins/${cryptoId}/market_chart`
      const response = await axios.get(url, {
        params: { vs_currency: 'usd', days },
      })

      const result = response.data.prices.map((price) => ({
        date: new Date(price[0]).toISOString().split('T')[0],
        timestamp: price[0],
        price: price[1],
      }))

      cache.set(cacheKey, result, constants.CRYPTO_CACHE_TTL)
      return result
    } catch (error) {
      Logger.error('Error fetching chart data', error)
      throw new Error(`Failed to fetch chart data for ${cryptoId}`)
    }
  }

  /**
   * Search cryptocurrencies
   */
  static async searchCrypto(query) {
    try {
      const cacheKey = `search_${query.toLowerCase()}`
      const cached = cache.get(cacheKey)

      if (cached) {
        Logger.debug('Cache hit for search results', { query })
        return cached
      }

      const url = `${constants.COINGECKO_API}/search`
      const response = await axios.get(url, { params: { query } })

      const result = response.data.coins
        .slice(0, constants.SEARCH_RESULTS_LIMIT)
        .map((coin) => ({
          id: coin.id,
          name: coin.name,
          symbol: coin.symbol.toUpperCase(),
          image: coin.thumb,
          market_cap_rank: coin.market_cap_rank,
        }))

      cache.set(cacheKey, result, constants.CRYPTO_CACHE_TTL)
      return result
    } catch (error) {
      Logger.error('Error searching crypto', error)
      throw new Error('Failed to search cryptocurrencies')
    }
  }

  /**
   * Clear cryptocurrency cache
   */
  static clearCache() {
    const keys = cache.keys()
    const cryptoKeys = keys.filter(
      (key) => key.startsWith('market_') || key.startsWith('crypto_') || key.startsWith('chart_') || key.startsWith('search_')
    )

    cryptoKeys.forEach((key) => cache.del(key))
    Logger.info('Crypto cache cleared', { clearedKeys: cryptoKeys.length })

    return { cleared: cryptoKeys.length }
  }
}

module.exports = CryptoController
