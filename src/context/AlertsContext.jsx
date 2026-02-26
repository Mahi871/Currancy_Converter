import React, { createContext, useState, useContext, useEffect } from 'react'

const AlertsContext = createContext()

export function AlertsProvider({ children }) {
  const [alerts, setAlerts] = useState([])

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('priceAlerts')
    if (saved) {
      setAlerts(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage when alerts change
  useEffect(() => {
    localStorage.setItem('priceAlerts', JSON.stringify(alerts))
  }, [alerts])

  const addAlert = (currency, condition, value) => {
    const newAlert = {
      id: Date.now(),
      currency,
      condition, // 'above' or 'below'
      value,
      createdAt: new Date().toLocaleDateString()
    }
    setAlerts([...alerts, newAlert])
    return newAlert.id
  }

  const removeAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  return (
    <AlertsContext.Provider value={{ alerts, addAlert, removeAlert }}>
      {children}
    </AlertsContext.Provider>
  )
}

export function useAlerts() {
  const context = useContext(AlertsContext)
  if (!context) {
    throw new Error('useAlerts must be used within AlertsProvider')
  }
  return context
}
