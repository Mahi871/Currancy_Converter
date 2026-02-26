import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useFavorites } from '../context/FavoritesContext'

function FavoritesDropdown({ onSelectFavorite }) {
  const [showDropdown, setShowDropdown] = useState(false)
  const { isDark } = useTheme()
  const { favorites, removeFavorite } = useFavorites()

  const handleSelect = (favorite) => {
    if (onSelectFavorite) {
      onSelectFavorite(favorite)
    }
    setShowDropdown(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
          isDark
            ? 'bg-purple-600/40 hover:bg-purple-500/50 text-white'
            : 'bg-white/30 hover:bg-white/40 text-slate-900'
        } ${favorites.length > 0 ? 'ring-2 ring-yellow-400/50' : ''}`}
        title="View favorite currency pairs"
      >
        <span className="text-lg">⭐</span>
        <span className="text-sm font-medium hidden sm:inline">{favorites.length}</span>
      </button>

      {showDropdown && (
        <div className={`absolute right-0 mt-2 w-72 rounded-lg shadow-xl z-50 transition-all duration-300 ${
          isDark
            ? 'bg-slate-800 border border-purple-500/50'
            : 'bg-white/40 border border-white/50 backdrop-blur-md'
        }`}>
          <div className={`px-4 py-3 border-b ${isDark ? 'border-purple-500/30' : 'border-white/30'}`}>
            <p className={`text-sm font-semibold ${isDark ? 'text-cyan-300' : 'text-slate-900'}`}>
              Favorite Pairs ({favorites.length})
            </p>
          </div>

          {favorites.length === 0 ? (
            <div className={`px-4 py-6 text-center ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
              <p className="text-sm">No favorites yet. Add your first one!</p>
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto">
              {favorites.map((favorite, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 flex items-center justify-between hover:bg-purple-600/40 transition-all cursor-pointer ${
                    idx !== favorites.length - 1 ? (isDark ? 'border-b border-slate-700' : 'border-b border-white/20') : ''
                  }`}
                  onClick={() => handleSelect(favorite)}
                >
                  <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {favorite}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeFavorite(favorite)
                    }}
                    className={`text-xs px-2 py-1 rounded transition-all ${
                      isDark
                        ? 'bg-red-600/40 hover:bg-red-600/60 text-red-300'
                        : 'bg-red-500/40 hover:bg-red-500/60 text-white'
                    }`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  )
}

export default FavoritesDropdown
