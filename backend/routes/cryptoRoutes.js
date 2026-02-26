const express = require('express')
const axios = require('axios')
const NodeCache = require('node-cache')

const router = express.Router()
const cache = new NodeCache({ stdTTL: 300 }) // Cache for 5 minutes

/**
 * @route   GET /api/v1/crypto/market
 * @desc    Get top cryptocurrencies by market cap
 * @query   {number} per_page - Number of results (default: 50)
 * @query   {number} page - Page number (default: 1)
 * @returns {object} List of cryptocurrencies
 */
router.get('/market', async (req, res) => {
  try {
    const { per_page = 50, page = 1 } = req.query
    const cacheKey = `market_${per_page}_${page}`
    const cachedData = cache.get(cacheKey)

    if (cachedData) {
      return res.status(200).json({
        status: 'success',
        data: cachedData,
        source: 'cache',
        timestamp: new Date(),
      })
    }

    const response = await axios.get(
      'https://api.coingecko.com/api/v3/coins/markets',
      {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: Math.min(per_page, 250),
          page,
          sparkline: false,
        },
      }
    )

    const cryptos = response.data.map((crypto) => ({
      id: crypto.id,
      name: crypto.name,
      symbol: crypto.symbol.toUpperCase(),
      image: crypto.image,
      current_price: crypto.current_price,
      market_cap: crypto.market_cap,
      market_cap_rank: crypto.market_cap_rank,
      total_volume: crypto.total_volume,
      price_change_percentage_24h: crypto.price_change_percentage_24h,
      price_change_percentage_7d_in_currency: crypto.price_change_percentage_7d_in_currency,
      ath: crypto.ath,
      atl: crypto.atl,
    }))

    cache.set(cacheKey, cryptos)

    res.status(200).json({
      status: 'success',
      data: cryptos,
      page: parseInt(page),
      per_page: parseInt(per_page),
      source: 'api',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error fetching market data:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch cryptocurrency market data',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/crypto/:id
 * @desc    Get detailed information about a cryptocurrency
 * @params  {string} id - Cryptocurrency ID
 * @returns {object} Detailed crypto information
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const cacheKey = `crypto_${id}`
    const cachedData = cache.get(cacheKey)

    if (cachedData) {
      return res.status(200).json({
        status: 'success',
        data: cachedData,
        source: 'cache',
        timestamp: new Date(),
      })
    }

    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false`
    )

    const crypto = {
      id: response.data.id,
      name: response.data.name,
      symbol: response.data.symbol.toUpperCase(),
      image: response.data.image.large,
      description: response.data.description?.en || '',
      market_data: {
        current_price: response.data.market_data?.current_price?.usd || null,
        market_cap: response.data.market_data?.market_cap?.usd || null,
        market_cap_rank: response.data.market_cap_rank,
        total_volume: response.data.market_data?.total_volume?.usd || null,
        price_change_24h: response.data.market_data?.price_change_24h || null,
        price_change_percentage_24h:
          response.data.market_data?.price_change_percentage_24h || null,
        ath: response.data.market_data?.ath?.usd || null,
        atl: response.data.market_data?.atl?.usd || null,
        total_supply: response.data.market_data?.total_supply || null,
        circulating_supply: response.data.market_data?.circulating_supply || null,
      },
      links: response.data.links || {},
    }

    cache.set(cacheKey, crypto)

    res.status(200).json({
      status: 'success',
      data: crypto,
      source: 'api',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error fetching crypto details:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch cryptocurrency details',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/crypto/:id/chart
 * @desc    Get price history chart data for a cryptocurrency
 * @params  {string} id - Cryptocurrency ID
 * @query   {number} days - Number of days (default: 30)
 * @returns {object} Chart data
 */
router.get('/:id/chart', async (req, res) => {
  try {
    const { id } = req.params
    const { days = 30 } = req.query
    const cacheKey = `chart_${id}_${days}`
    const cachedData = cache.get(cacheKey)

    if (cachedData) {
      return res.status(200).json({
        status: 'success',
        data: cachedData,
        source: 'cache',
        timestamp: new Date(),
      })
    }

    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${id}/market_chart`,
      {
        params: {
          vs_currency: 'usd',
          days,
          interval: 'daily',
        },
      }
    )

    const chartData = response.data.prices.map(([timestamp, price]) => ({
      date: new Date(timestamp).toISOString().split('T')[0],
      timestamp,
      price: parseFloat(price.toFixed(2)),
    }))

    cache.set(cacheKey, chartData)

    res.status(200).json({
      status: 'success',
      data: chartData,
      days: parseInt(days),
      source: 'api',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error fetching chart data:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch chart data',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/crypto/search
 * @desc    Search cryptocurrencies by name or symbol
 * @query   {string} query - Search query
 * @returns {object} Search results
 */
router.get('/search/results', async (req, res) => {
  try {
    const { query } = req.query

    if (!query || query.length < 2) {
      return res.status(400).json({
        status: 'error',
        message: 'Search query must be at least 2 characters',
      })
    }

    const response = await axios.get(
      'https://api.coingecko.com/api/v3/search',
      {
        params: {
          query: query.toLowerCase(),
        },
      }
    )

    const results = response.data.coins.slice(0, 20).map((coin) => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      image: coin.large,
      market_cap_rank: coin.market_cap_rank,
    }))

    res.status(200).json({
      status: 'success',
      data: results,
      query,
      source: 'api',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error searching cryptos:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to search cryptocurrencies',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/crypto/clear-cache
 * @desc    Clear crypto cache (admin only)
 * @returns {object} Success message
 */
router.post('/clear-cache', (req, res) => {
  try {
    cache.flushAll()
    res.status(200).json({
      status: 'success',
      message: 'Crypto cache cleared',
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to clear cache',
      error: error.message,
    })
  }
})

module.exports = router
