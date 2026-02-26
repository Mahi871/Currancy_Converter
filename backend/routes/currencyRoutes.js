const express = require('express')
const axios = require('axios')
const NodeCache = require('node-cache')

const router = express.Router()
const cache = new NodeCache({ stdTTL: 600 }) // Cache for 10 minutes

/**
 * @route   GET /api/v1/currency/rates
 * @desc    Get currency conversion rates
 * @query   {string} from - Base currency (default: USD)
 * @query   {string} to - Target currencies (comma-separated or single)
 * @returns {object} Exchange rates
 */
router.get('/rates', async (req, res) => {
  try {
    const { from = 'USD', to } = req.query
    
    if (!to) {
      return res.status(400).json({
        status: 'error',
        message: 'Target currency (to) is required',
      })
    }

    // Check cache
    const cacheKey = `rates_${from}_${to}`
    const cachedData = cache.get(cacheKey)
    
    if (cachedData) {
      return res.status(200).json({
        status: 'success',
        data: cachedData,
        source: 'cache',
        timestamp: new Date(),
      })
    }

    // Fetch from API
    const response = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${from.toUpperCase()}`
    )

    const rates = response.data.rates
    const result = {
      base: from.toUpperCase(),
      rates: to
        .split(',')
        .reduce((acc, currency) => {
          const curr = currency.trim().toUpperCase()
          acc[curr] = rates[curr] || null
          return acc
        }, {}),
      date: response.data.date,
    }

    // Cache the result
    cache.set(cacheKey, result)

    res.status(200).json({
      status: 'success',
      data: result,
      source: 'api',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error fetching rates:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch exchange rates',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/currency/all
 * @desc    Get all available currencies
 * @returns {object} List of all currencies
 */
router.get('/all', async (req, res) => {
  try {
    const cacheKey = 'all_currencies'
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
      'https://api.exchangerate-api.com/v4/latest/USD'
    )

    const currencies = Object.keys(response.data.rates).map((code) => ({
      code,
      name: code, // You can add proper currency names if needed
    }))

    cache.set(cacheKey, currencies)

    res.status(200).json({
      status: 'success',
      data: currencies,
      source: 'api',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error fetching currencies:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch currencies',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/currency/convert
 * @desc    Convert amount from one currency to another
 * @body    {number} amount - Amount to convert
 * @body    {string} from - Source currency
 * @body    {string} to - Target currency
 * @returns {object} Converted amount
 */
router.post('/convert', async (req, res) => {
  try {
    const { amount, from = 'USD', to = 'INR' } = req.body

    if (!amount || amount <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Valid amount is required',
      })
    }

    const cacheKey = `rates_${from}_${to}`
    let ratesData = cache.get(cacheKey)

    if (!ratesData) {
      const response = await axios.get(
        `https://api.exchangerate-api.com/v4/latest/${from.toUpperCase()}`
      )
      ratesData = {
        base: from.toUpperCase(),
        rates: response.data.rates,
      }
      cache.set(cacheKey, ratesData)
    }

    const rate = ratesData.rates[to.toUpperCase()]
    
    if (!rate) {
      return res.status(400).json({
        status: 'error',
        message: `Currency ${to} not found`,
      })
    }

    const convertedAmount = (amount * rate).toFixed(2)

    res.status(200).json({
      status: 'success',
      data: {
        from: from.toUpperCase(),
        to: to.toUpperCase(),
        amount,
        convertedAmount: parseFloat(convertedAmount),
        rate,
      },
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('Error converting currency:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to convert currency',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/currency/clear-cache
 * @desc    Clear currency cache (admin only)
 * @returns {object} Success message
 */
router.post('/clear-cache', (req, res) => {
  try {
    cache.flushAll()
    res.status(200).json({
      status: 'success',
      message: 'Currency cache cleared',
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
