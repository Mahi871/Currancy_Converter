import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useNavigate } from 'react-router-dom'

function AdminPanel() {
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const [adminPassword, setAdminPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')

  const handleAdminLogin = (e) => {
    e.preventDefault()
    setError('')

    // Simple admin password verification (in production, use backend)
    const correctPassword = 'admin123'
    
    if (adminPassword === correctPassword) {
      setIsAuthenticated(true)
      setAdminPassword('')
    } else {
      setError('Invalid admin password')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen flex items-center justify-center py-12 px-4 transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-slate-900 via-red-900/20 to-slate-900'
          : 'bg-gradient-to-br from-red-50 via-orange-50 to-red-50'
      }`}>
        <div className="w-full max-w-md px-4">
          <div className={`rounded-lg shadow-2xl p-8 backdrop-blur-sm transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-br from-slate-800/80 to-red-900/40 border border-red-500/30'
              : 'bg-white/90 border border-white/50'
          }`}>
            <div className="text-center mb-8">
              <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                🔐 Admin Panel
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                Secure admin access required
              </p>
            </div>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-600 text-sm">
                ❌ {error}
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  Admin Password
                </label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className={`w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-slate-700/50 border-red-500/30 text-white placeholder-gray-400 focus:border-red-400 focus:ring-red-400/50'
                      : 'bg-white/50 border-gray-300 text-slate-900 placeholder-gray-400 focus:border-red-500 focus:ring-red-500/30'
                  }`}
                />
              </div>

              <button
                type="submit"
                className={`w-full py-2 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 ${
                  isDark
                    ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-500 hover:to-orange-500'
                    : 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600'
                }`}
              >
                Access Admin Panel
              </button>
            </form>

            <div className={`mt-6 pt-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} text-center`}>
              <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Demo password: <strong>admin123</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDark
        ? 'bg-gradient-to-br from-slate-900 to-red-900/20'
        : 'bg-gradient-to-br from-red-50 to-orange-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Admin Dashboard
          </h1>
          <button
            onClick={() => {
              setIsAuthenticated(false)
              navigate('/')
            }}
            className={`px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
              isDark
                ? 'bg-red-600/30 text-red-400 hover:bg-red-600/50'
                : 'bg-red-500/30 text-red-600 hover:bg-red-500/50'
            }`}
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Admin Stats */}
          <div className={`p-6 rounded-lg shadow-lg transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-br from-slate-800 to-slate-700 border border-red-500/20'
              : 'bg-white/80 border border-white/50'
          }`}>
            <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              👥 Total Users
            </h3>
            <p className={`text-3xl font-bold ${isDark ? 'text-red-400' : 'text-red-600'}`}>
              1,234
            </p>
          </div>

          <div className={`p-6 rounded-lg shadow-lg transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-br from-slate-800 to-slate-700 border border-red-500/20'
              : 'bg-white/80 border border-white/50'
          }`}>
            <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              💱 Conversions Today
            </h3>
            <p className={`text-3xl font-bold ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>
              5,678
            </p>
          </div>

          <div className={`p-6 rounded-lg shadow-lg transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-br from-slate-800 to-slate-700 border border-red-500/20'
              : 'bg-white/80 border border-white/50'
          }`}>
            <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              📊 Active Sessions
            </h3>
            <p className={`text-3xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
              234
            </p>
          </div>
        </div>

        <div className={`mt-8 p-6 rounded-lg shadow-lg transition-all duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-slate-800 to-slate-700 border border-red-500/20'
            : 'bg-white/80 border border-white/50'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            🔧 Admin Tools
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <button className={`p-4 rounded-lg text-left transition-all duration-300 font-bold ${
              isDark
                ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white'
                : 'bg-white/50 hover:bg-white/70 text-slate-900'
            }`}>
              Manage Users
            </button>
            <button className={`p-4 rounded-lg text-left transition-all duration-300 font-bold ${
              isDark
                ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white'
                : 'bg-white/50 hover:bg-white/70 text-slate-900'
            }`}>
              View Reports
            </button>
            <button className={`p-4 rounded-lg text-left transition-all duration-300 font-bold ${
              isDark
                ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white'
                : 'bg-white/50 hover:bg-white/70 text-slate-900'
            }`}>
              System Settings
            </button>
            <button className={`p-4 rounded-lg text-left transition-all duration-300 font-bold ${
              isDark
                ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white'
                : 'bg-white/50 hover:bg-white/70 text-slate-900'
            }`}>
              Audit Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
