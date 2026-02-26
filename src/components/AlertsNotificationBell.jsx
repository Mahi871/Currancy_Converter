import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useAlerts } from '../context/AlertsContext'

function AlertsNotificationBell() {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ currency: '', condition: 'above', value: '' })
  const { isDark } = useTheme()
  const { alerts, addAlert, removeAlert } = useAlerts()

  const handleAddAlert = () => {
    if (formData.currency && formData.value) {
      addAlert(formData.currency, formData.condition, parseFloat(formData.value))
      setFormData({ currency: '', condition: 'above', value: '' })
      setShowForm(false)
    }
  }

  const unreadCount = alerts.length

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 relative ${
          isDark
            ? 'bg-purple-600/40 hover:bg-purple-500/50 text-white'
            : 'bg-white/30 hover:bg-white/40 text-slate-900'
        }`}
        title="View price alerts"
      >
        <span className="text-lg">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className={`absolute right-0 mt-2 w-80 rounded-lg shadow-xl z-50 transition-all duration-300 ${
          isDark
            ? 'bg-slate-800 border border-purple-500/50'
            : 'bg-white/40 border border-white/50 backdrop-blur-md'
        }`}>
          <div className={`px-4 py-3 border-b ${isDark ? 'border-purple-500/30' : 'border-white/30'} flex justify-between items-center`}>
            <p className={`text-sm font-semibold ${isDark ? 'text-cyan-300' : 'text-slate-900'}`}>
              Price Alerts ({alerts.length})
            </p>
            <button
              onClick={() => setShowForm(!showForm)}
              className={`text-xs px-2 py-1 rounded transition-all ${
                isDark
                  ? 'bg-cyan-600/40 hover:bg-cyan-600/60 text-cyan-300'
                  : 'bg-blue-500/40 hover:bg-blue-500/60 text-white'
              }`}
            >
              + New
            </button>
          </div>

          {showForm && (
            <div className={`px-4 py-3 border-b ${isDark ? 'border-purple-500/30' : 'border-white/30'}`}>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Currency (e.g., BTC, USD)"
                  value={formData.currency}
                  onChange={(e) => setFormData({...formData, currency: e.target.value.toUpperCase()})}
                  className={`w-full px-3 py-1 rounded text-sm outline-none ${
                    isDark
                      ? 'bg-slate-700/50 text-white border border-purple-500/30 focus:border-cyan-400'
                      : 'bg-white/30 text-slate-900 border border-white/30 focus:border-blue-400'
                  }`}
                />
                <div className="flex gap-2">
                  <select
                    value={formData.condition}
                    onChange={(e) => setFormData({...formData, condition: e.target.value})}
                    className={`px-3 py-1 rounded text-sm outline-none flex-1 ${
                      isDark
                        ? 'bg-slate-700/50 text-white border border-purple-500/30'
                        : 'bg-white/30 text-slate-900 border border-white/30'
                    }`}
                  >
                    <option value="above">Price Above</option>
                    <option value="below">Price Below</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Value"
                    value={formData.value}
                    onChange={(e) => setFormData({...formData, value: e.target.value})}
                    className={`w-20 px-3 py-1 rounded text-sm outline-none ${
                      isDark
                        ? 'bg-slate-700/50 text-white border border-purple-500/30 focus:border-cyan-400'
                        : 'bg-white/30 text-slate-900 border border-white/30 focus:border-blue-400'
                    }`}
                  />
                </div>
                <button
                  onClick={handleAddAlert}
                  className={`w-full py-1 rounded text-sm font-medium transition-all ${
                    isDark
                      ? 'bg-cyan-600/60 hover:bg-cyan-600/80 text-white'
                      : 'bg-blue-500/60 hover:bg-blue-500/80 text-white'
                  }`}
                >
                  Set Alert
                </button>
              </div>
            </div>
          )}

          {alerts.length === 0 ? (
            <div className={`px-4 py-6 text-center ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
              <p className="text-sm">No price alerts set. Create one to get started!</p>
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto">
              {alerts.map((alert, idx) => (
                <div
                  key={alert.id}
                  className={`px-4 py-3 flex items-center justify-between ${
                    idx !== alerts.length - 1 ? (isDark ? 'border-b border-slate-700' : 'border-b border-white/20') : ''
                  }`}
                >
                  <div className="flex-1">
                    <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {alert.currency} {alert.condition === 'above' ? '📈' : '📉'} ${alert.value}
                    </p>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                      {alert.createdAt}
                    </p>
                  </div>
                  <button
                    onClick={() => removeAlert(alert.id)}
                    className={`text-xs px-2 py-1 rounded transition-all ${
                      isDark
                        ? 'bg-red-600/40 hover:bg-red-600/60 text-red-300'
                        : 'bg-red-500/40 hover:bg-red-500/60 text-white'
                    }`}
                  >
                    Delete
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

export default AlertsNotificationBell
