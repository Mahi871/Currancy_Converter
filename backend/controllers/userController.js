const jwt = require('jsonwebtoken')
const bcryptjs = require('bcryptjs')
const HttpResponse = require('../utils/httpResponse')
const Logger = require('../utils/logger')
const constants = require('../config/constants')

// In-memory user storage (replace with MongoDB)
const users = new Map()

/**
 * User Controller
 * Handles user registration, login, and profile management
 */

class UserController {
  /**
   * Register new user
   */
  static async registerUser(email, password) {
    try {
      // Check if user already exists
      if (users.has(email)) {
        throw new Error('User already exists')
      }

      // Hash password
      const hashedPassword = await bcryptjs.hash(password, 10)

      // Create user
      const userId = Date.now().toString()
      const user = {
        id: userId,
        email,
        password: hashedPassword,
        createdAt: new Date(),
      }

      users.set(email, user)
      Logger.info('User registered', { email })

      // Generate token
      const token = this.generateToken(userId, email)

      return {
        user: { id: user.id, email: user.email, createdAt: user.createdAt },
        token,
      }
    } catch (error) {
      Logger.error('Registration error', error)
      throw error
    }
  }

  /**
   * Login user
   */
  static async loginUser(email, password) {
    try {
      const user = users.get(email)

      if (!user) {
        throw new Error('Invalid email or password')
      }

      // Verify password
      const isPasswordValid = await bcryptjs.compare(password, user.password)

      if (!isPasswordValid) {
        throw new Error('Invalid email or password')
      }

      Logger.info('User logged in', { email })

      // Generate token
      const token = this.generateToken(user.id, email)

      return {
        user: { id: user.id, email: user.email, createdAt: user.createdAt },
        token,
      }
    } catch (error) {
      Logger.error('Login error', error)
      throw error
    }
  }

  /**
   * Get user profile
   */
  static async getUserProfile(userId, userEmail) {
    try {
      const user = users.get(userEmail)

      if (!user || user.id !== userId) {
        throw new Error('User not found')
      }

      return {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      }
    } catch (error) {
      Logger.error('Error fetching profile', error)
      throw error
    }
  }

  /**
   * Verify JWT token
   */
  static verifyTokenValidity(token) {
    try {
      const decoded = jwt.verify(token, constants.JWT_SECRET)
      return { userId: decoded.userId, valid: true }
    } catch (error) {
      throw new Error('Invalid token')
    }
  }

  /**
   * Generate JWT token
   */
  static generateToken(userId, email) {
    return jwt.sign({ userId, email }, constants.JWT_SECRET, {
      expiresIn: constants.JWT_EXPIRY,
    })
  }
}

module.exports = UserController
