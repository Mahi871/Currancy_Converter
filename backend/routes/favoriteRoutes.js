const express = require('express')

const router = express.Router()

// In-memory storage for favorites (replace with MongoDB in production)
const favorites = new Map()

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'No token provided',
    })
  }

  try {
    const jwt = require('jsonwebtoken')
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your_secret_key_change_in_production'
    )
    req.userId = decoded.userId
    next()
  } catch (error) {
    res.status(401).json({
      status: 'error',
      message: 'Invalid or expired token',
    })
  }
}

/**
 * @route   POST /api/v1/favorites/add
 * @desc    Add cryptocurrency to favorites (protected)
 * @body    {string} cryptoId - Cryptocurrency ID
 * @body    {string} name - Cryptocurrency name
 * @body    {string} symbol - Cryptocurrency symbol
 * @headers {string} Authorization - Bearer token
 * @returns {object} Updated favorites list
 */
router.post('/add', verifyToken, (req, res) => {
  try {
    const { cryptoId, name, symbol } = req.body

    if (!cryptoId) {
      return res.status(400).json({
        status: 'error',
        message: 'Cryptocurrency ID is required',
      })
    }

    if (!favorites.has(req.userId)) {
      favorites.set(req.userId, [])
    }

    const userFavorites = favorites.get(req.userId)
    const exists = userFavorites.some((fav) => fav.id === cryptoId)

    if (exists) {
      return res.status(409).json({
        status: 'error',
        message: 'Cryptocurrency already in favorites',
      })
    }

    userFavorites.push({
      id: cryptoId,
      name,
      symbol,
      addedAt: new Date(),
    })

    res.status(201).json({
      status: 'success',
      message: 'Added to favorites',
      data: userFavorites,
    })
  } catch (error) {
    console.error('Error adding favorite:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to add favorite',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/favorites
 * @desc    Get user favorites (protected)
 * @headers {string} Authorization - Bearer token
 * @returns {object} User favorites list
 */
router.get('/', verifyToken, (req, res) => {
  try {
    const userFavorites = favorites.get(req.userId) || []

    res.status(200).json({
      status: 'success',
      data: userFavorites,
      count: userFavorites.length,
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch favorites',
      error: error.message,
    })
  }
})

/**
 * @route   DELETE /api/v1/favorites/:cryptoId
 * @desc    Remove cryptocurrency from favorites (protected)
 * @params  {string} cryptoId - Cryptocurrency ID
 * @headers {string} Authorization - Bearer token
 * @returns {object} Updated favorites list
 */
router.delete('/:cryptoId', verifyToken, (req, res) => {
  try {
    const { cryptoId } = req.params

    if (!favorites.has(req.userId)) {
      return res.status(404).json({
        status: 'error',
        message: 'No favorites found',
      })
    }

    const userFavorites = favorites.get(req.userId)
    const initialLength = userFavorites.length

    const updatedFavorites = userFavorites.filter((fav) => fav.id !== cryptoId)

    if (updatedFavorites.length === initialLength) {
      return res.status(404).json({
        status: 'error',
        message: 'Cryptocurrency not found in favorites',
      })
    }

    favorites.set(req.userId, updatedFavorites)

    res.status(200).json({
      status: 'success',
      message: 'Removed from favorites',
      data: updatedFavorites,
    })
  } catch (error) {
    console.error('Error removing favorite:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to remove favorite',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/favorites/clear
 * @desc    Clear all favorites (protected)
 * @headers {string} Authorization - Bearer token
 * @returns {object} Success message
 */
router.post('/clear', verifyToken, (req, res) => {
  try {
    favorites.set(req.userId, [])

    res.status(200).json({
      status: 'success',
      message: 'All favorites cleared',
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to clear favorites',
      error: error.message,
    })
  }
})

module.exports = router
