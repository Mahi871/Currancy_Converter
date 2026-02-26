const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const validator = require('validator')

const router = express.Router()

// In-memory user storage (replace with MongoDB in production)
const users = new Map()

// Helper function to generate JWT
const generateToken = (userId) => {
  return jwt.sign(
    { userId, timestamp: Date.now() },
    process.env.JWT_SECRET || 'your_secret_key_change_in_production',
    { expiresIn: '7d' }
  )
}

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
 * @route   POST /api/v1/users/register
 * @desc    Register a new user
 * @body    {string} email - User email
 * @body    {string} password - User password
 * @returns {object} User data and token
 */
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required',
      })
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid email address',
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must be at least 6 characters',
      })
    }

    // Check if user exists
    if (users.has(email)) {
      return res.status(409).json({
        status: 'error',
        message: 'User already exists',
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const userId = Date.now().toString()
    const user = {
      id: userId,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    }

    users.set(email, user)

    const token = generateToken(userId)

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    })
  } catch (error) {
    console.error('Error registering user:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to register user',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/users/login
 * @desc    Login user
 * @body    {string} email - User email
 * @body    {string} password - User password
 * @returns {object} User data and token
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required',
      })
    }

    // Find user
    const user = users.get(email)

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      })
    }

    const token = generateToken(user.id)

    res.status(200).json({
      status: 'success',
      message: 'Logged in successfully',
      data: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    })
  } catch (error) {
    console.error('Error logging in:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to login',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/users/profile
 * @desc    Get user profile (protected)
 * @headers {string} Authorization - Bearer token
 * @returns {object} User profile
 */
router.get('/profile', verifyToken, (req, res) => {
  try {
    // Find user by ID
    let user = null
    for (const [email, userData] of users.entries()) {
      if (userData.id === req.userId) {
        user = userData
        break
      }
    }

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    res.status(200).json({
      status: 'success',
      data: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch profile',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/users/verify-token
 * @desc    Verify if token is valid
 * @headers {string} Authorization - Bearer token
 * @returns {object} Verification result
 */
router.post('/verify-token', verifyToken, (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Token is valid',
    userId: req.userId,
  })
})

module.exports = router
