import React, { createContext, useState, useContext, useEffect } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('currencyFavorites')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage when favorites change
  useEffect(() => {
    localStorage.setItem('currencyFavorites', JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (pair) => {
    if (!favorites.includes(pair)) {
      setFavorites([...favorites, pair])
    }
  }

  const removeFavorite = (pair) => {
    setFavorites(favorites.filter(fav => fav !== pair))
  }

  const isFavorite = (pair) => favorites.includes(pair)

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
