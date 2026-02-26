const Logger = require('../utils/logger')

// In-memory alerts storage (replace with MongoDB)
const alerts = new Map()

/**
 * Alerts Controller
 * Handles price alerts management
 */

class AlertsController {
  /**
   * Create price alert
   */
  static createAlert(userId, cryptoId, name, symbol, type, targetPrice = null, changePercent = null) {
    try {
      if (!alerts.has(userId)) {
        alerts.set(userId, [])
      }

      const userAlerts = alerts.get(userId)
      const alertId = Date.now().toString()

      const alert = {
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

      userAlerts.push(alert)
      Logger.info('Alert created', { userId, alertId, cryptoId, type })

      return alert
    } catch (error) {
      Logger.error('Error creating alert', error)
      throw error
    }
  }

  /**
   * Get user alerts
   */
  static getAlerts(userId, onlyActive = false) {
    try {
      let userAlerts = alerts.get(userId) || []

      if (onlyActive) {
        userAlerts = userAlerts.filter((alert) => alert.isActive)
      }

      Logger.debug('Fetched alerts', { userId, count: userAlerts.length, onlyActive })
      return userAlerts
    } catch (error) {
      Logger.error('Error fetching alerts', error)
      throw error
    }
  }

  /**
   * Update alert
   */
  static updateAlert(userId, alertId, updateData) {
    try {
      if (!alerts.has(userId)) {
        throw new Error('No alerts found')
      }

      const userAlerts = alerts.get(userId)
      const alert = userAlerts.find((a) => a.id === alertId)

      if (!alert) {
        throw new Error('Alert not found')
      }

      // Update allowed fields
      if (updateData.type) alert.type = updateData.type
      if (updateData.targetPrice !== undefined) alert.targetPrice = updateData.targetPrice
      if (updateData.changePercent !== undefined) alert.changePercent = updateData.changePercent
      if (updateData.isActive !== undefined) alert.isActive = updateData.isActive

      Logger.info('Alert updated', { userId, alertId })
      return alert
    } catch (error) {
      Logger.error('Error updating alert', error)
      throw error
    }
  }

  /**
   * Delete alert
   */
  static deleteAlert(userId, alertId) {
    try {
      if (!alerts.has(userId)) {
        throw new Error('No alerts found')
      }

      const userAlerts = alerts.get(userId)
      const initialLength = userAlerts.length

      const updated = userAlerts.filter((a) => a.id !== alertId)

      if (updated.length === initialLength) {
        throw new Error('Alert not found')
      }

      alerts.set(userId, updated)
      Logger.info('Alert deleted', { userId, alertId })

      return { deleted: true }
    } catch (error) {
      Logger.error('Error deleting alert', error)
      throw error
    }
  }

  /**
   * Trigger alert (mark as triggered)
   */
  static triggerAlert(userId, alertId) {
    try {
      if (!alerts.has(userId)) {
        throw new Error('No alerts found')
      }

      const userAlerts = alerts.get(userId)
      const alert = userAlerts.find((a) => a.id === alertId)

      if (!alert) {
        throw new Error('Alert not found')
      }

      alert.triggeredAt = new Date()
      alert.isActive = false

      Logger.info('Alert triggered', { userId, alertId })
      return alert
    } catch (error) {
      Logger.error('Error triggering alert', error)
      throw error
    }
  }

  /**
   * Clear all alerts
   */
  static clearAlerts(userId) {
    try {
      alerts.set(userId, [])
      Logger.info('Cleared all alerts', { userId })
      return []
    } catch (error) {
      Logger.error('Error clearing alerts', error)
      throw error
    }
  }
}

module.exports = AlertsController
