const express = require('express')

const router = express.Router()

// In-memory storage for alerts (replace with MongoDB in production)
const alerts = new Map()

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
 * @route   POST /api/v1/alerts/create
 * @desc    Create a price alert for a cryptocurrency (protected)
 * @body    {string} cryptoId - Cryptocurrency ID
 * @body    {string} name - Cryptocurrency name
 * @body    {string} symbol - Cryptocurrency symbol
 * @body    {string} type - Alert type: "above", "below", "change"
 * @body    {number} targetPrice - Target price for alert
 * @body    {number} changePercent - Percentage change threshold (for "change" type)
 * @headers {string} Authorization - Bearer token
 * @returns {object} Created alert
 */
router.post('/create', verifyToken, (req, res) => {
  try {
    const { cryptoId, name, symbol, type, targetPrice, changePercent } = req.body

    if (!cryptoId || !type) {
      return res.status(400).json({
        status: 'error',
        message: 'Cryptocurrency ID and alert type are required',
      })
    }

    if (!['above', 'below', 'change'].includes(type)) {
      return res.status(400).json({
        status: 'error',
        message: 'Alert type must be "above", "below", or "change"',
      })
    }

    if (type !== 'change' && !targetPrice) {
      return res.status(400).json({
        status: 'error',
        message: 'Target price is required for "above" and "below" alerts',
      })
    }

    if (type === 'change' && !changePercent) {
      return res.status(400).json({
        status: 'error',
        message: 'Change percentage is required for "change" alerts',
      })
    }

    if (!alerts.has(req.userId)) {
      alerts.set(req.userId, [])
    }

    const userAlerts = alerts.get(req.userId)
    const alertId = Date.now().toString()

    const newAlert = {
      id: alertId,
      cryptoId,
      name,
      symbol,
      type,
      targetPrice: type !== 'change' ? targetPrice : null,
      changePercent: type === 'change' ? changePercent : null,
      isActive: true,
      createdAt: new Date(),
      triggeredAt: null,
    }

    userAlerts.push(newAlert)

    res.status(201).json({
      status: 'success',
      message: 'Alert created successfully',
      data: newAlert,
    })
  } catch (error) {
    console.error('Error creating alert:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to create alert',
      error: error.message,
    })
  }
})

/**
 * @route   GET /api/v1/alerts
 * @desc    Get user alerts (protected)
 * @query   {boolean} active - Filter active alerts only (optional)
 * @headers {string} Authorization - Bearer token
 * @returns {object} User alerts list
 */
router.get('/', verifyToken, (req, res) => {
  try {
    const { active } = req.query
    let userAlerts = alerts.get(req.userId) || []

    if (active === 'true') {
      userAlerts = userAlerts.filter((alert) => alert.isActive)
    }

    res.status(200).json({
      status: 'success',
      data: userAlerts,
      count: userAlerts.length,
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch alerts',
      error: error.message,
    })
  }
})

/**
 * @route   PUT /api/v1/alerts/:alertId
 * @desc    Update an alert (protected)
 * @params  {string} alertId - Alert ID
 * @body    {string} type - Alert type (optional)
 * @body    {number} targetPrice - Target price (optional)
 * @body    {number} changePercent - Percentage change (optional)
 * @body    {boolean} isActive - Alert status (optional)
 * @headers {string} Authorization - Bearer token
 * @returns {object} Updated alert
 */
router.put('/:alertId', verifyToken, (req, res) => {
  try {
    const { alertId } = req.params
    const { type, targetPrice, changePercent, isActive } = req.body

    if (!alerts.has(req.userId)) {
      return res.status(404).json({
        status: 'error',
        message: 'No alerts found',
      })
    }

    const userAlerts = alerts.get(req.userId)
    const alert = userAlerts.find((a) => a.id === alertId)

    if (!alert) {
      return res.status(404).json({
        status: 'error',
        message: 'Alert not found',
      })
    }

    // Update fields if provided
    if (type && ['above', 'below', 'change'].includes(type)) {
      alert.type = type
    }
    if (targetPrice !== undefined && type !== 'change') {
      alert.targetPrice = targetPrice
    }
    if (changePercent !== undefined && type === 'change') {
      alert.changePercent = changePercent
    }
    if (isActive !== undefined) {
      alert.isActive = isActive
    }

    res.status(200).json({
      status: 'success',
      message: 'Alert updated successfully',
      data: alert,
    })
  } catch (error) {
    console.error('Error updating alert:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to update alert',
      error: error.message,
    })
  }
})

/**
 * @route   DELETE /api/v1/alerts/:alertId
 * @desc    Delete an alert (protected)
 * @params  {string} alertId - Alert ID
 * @headers {string} Authorization - Bearer token
 * @returns {object} Success message
 */
router.delete('/:alertId', verifyToken, (req, res) => {
  try {
    const { alertId } = req.params

    if (!alerts.has(req.userId)) {
      return res.status(404).json({
        status: 'error',
        message: 'No alerts found',
      })
    }

    const userAlerts = alerts.get(req.userId)
    const initialLength = userAlerts.length

    const updatedAlerts = userAlerts.filter((a) => a.id !== alertId)

    if (updatedAlerts.length === initialLength) {
      return res.status(404).json({
        status: 'error',
        message: 'Alert not found',
      })
    }

    alerts.set(req.userId, updatedAlerts)

    res.status(200).json({
      status: 'success',
      message: 'Alert deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting alert:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete alert',
      error: error.message,
    })
  }
})

/**
 * @route   POST /api/v1/alerts/trigger/:alertId
 * @desc    Mark alert as triggered (protected)
 * @params  {string} alertId - Alert ID
 * @headers {string} Authorization - Bearer token
 * @returns {object} Updated alert
 */
router.post('/trigger/:alertId', verifyToken, (req, res) => {
  try {
    const { alertId } = req.params

    if (!alerts.has(req.userId)) {
      return res.status(404).json({
        status: 'error',
        message: 'No alerts found',
      })
    }

    const userAlerts = alerts.get(req.userId)
    const alert = userAlerts.find((a) => a.id === alertId)

    if (!alert) {
      return res.status(404).json({
        status: 'error',
        message: 'Alert not found',
      })
    }

    alert.triggeredAt = new Date()
    alert.isActive = false // Deactivate after triggering

    res.status(200).json({
      status: 'success',
      message: 'Alert triggered',
      data: alert,
    })
  } catch (error) {
    console.error('Error triggering alert:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Failed to trigger alert',
      error: error.message,
    })
  }
})

/**
 * @route   DELETE /api/v1/alerts/clear
 * @desc    Clear all alerts (protected)
 * @headers {string} Authorization - Bearer token
 * @returns {object} Success message
 */
router.delete('/clear', verifyToken, (req, res) => {
  try {
    alerts.set(req.userId, [])

    res.status(200).json({
      status: 'success',
      message: 'All alerts cleared',
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to clear alerts',
      error: error.message,
    })
  }
})

module.exports = router
