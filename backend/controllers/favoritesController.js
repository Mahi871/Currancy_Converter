const Logger = require('../utils/logger')

// In-memory favorites storage (replace with MongoDB)
const favorites = new Map()

/**
 * Favorites Controller
 * Handles favorite cryptocurrency management
 */

class FavoritesController {
  /**
   * Add cryptocurrency to favorites
   */
  static addToFavorites(userId, cryptoId, name, symbol) {
    try {
      if (!favorites.has(userId)) {
        favorites.set(userId, [])
      }

      const userFavorites = favorites.get(userId)

      // Check if already exists
      if (userFavorites.some((fav) => fav.id === cryptoId)) {
        throw new Error('Cryptocurrency already in favorites')
      }

      const favorite = {
        id: cryptoId,
        name,
        symbol,
        addedAt: new Date(),
      }

      userFavorites.push(favorite)
      Logger.info('Added to favorites', { userId, cryptoId })

      return userFavorites
    } catch (error) {
      Logger.error('Error adding favorite', error)
      throw error
    }
  }

  /**
   * Get user favorites
   */
  static getFavorites(userId) {
    try {
      const userFavorites = favorites.get(userId) || []
      Logger.debug('Fetched favorites', { userId, count: userFavorites.length })
      return userFavorites
    } catch (error) {
      Logger.error('Error fetching favorites', error)
      throw error
    }
  }

  /**
   * Remove from favorites
   */
  static removeFromFavorites(userId, cryptoId) {
    try {
      if (!favorites.has(userId)) {
        throw new Error('No favorites found')
      }

      const userFavorites = favorites.get(userId)
      const initialLength = userFavorites.length

      const updated = userFavorites.filter((fav) => fav.id !== cryptoId)

      if (updated.length === initialLength) {
        throw new Error('Cryptocurrency not found in favorites')
      }

      favorites.set(userId, updated)
      Logger.info('Removed from favorites', { userId, cryptoId })

      return updated
    } catch (error) {
      Logger.error('Error removing favorite', error)
      throw error
    }
  }

  /**
   * Clear all favorites
   */
  static clearFavorites(userId) {
    try {
      favorites.set(userId, [])
      Logger.info('Cleared all favorites', { userId })
      return []
    } catch (error) {
      Logger.error('Error clearing favorites', error)
      throw error
    }
  }
}

module.exports = FavoritesController
