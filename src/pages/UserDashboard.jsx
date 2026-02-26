import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function UserDashboard() {
  const { isDark } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDark
        ? 'bg-gradient-to-br from-slate-900 to-green-900/20'
        : 'bg-gradient-to-br from-green-50 to-emerald-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            User Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className={`px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
              isDark
                ? 'bg-red-600/30 text-red-400 hover:bg-red-600/50'
                : 'bg-red-500/30 text-red-600 hover:bg-red-500/50'
            }`}
          >
            Logout
          </button>
        </div>

        {/* User Info */}
        <div className={`p-6 rounded-lg shadow-lg mb-8 transition-all duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-slate-800 to-slate-700 border border-green-500/20'
            : 'bg-white/80 border border-white/50'
        }`}>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Welcome, {user?.email?.split('@')[0] || 'User'}! 👋
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Email</p>
              <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {user?.email}
              </p>
            </div>
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Account Status</p>
              <p className={`text-lg font-bold text-green-500`}>
                ✓ Active
              </p>
            </div>
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Member Since</p>
              <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                2026
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['profile', 'activity', 'preferences', 'security'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-bold transition-all duration-300 capitalize ${
                activeTab === tab
                  ? isDark
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                    : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                  : isDark
                  ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                  : 'bg-white/50 text-slate-900 hover:bg-white/70'
              }`}
            >
              {tab === 'profile' ? '👤 ' : tab === 'activity' ? '📊 ' : tab === 'preferences' ? '⚙️ ' : '🔒 '}
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={`p-6 rounded-lg shadow-lg transition-all duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-slate-800 to-slate-700 border border-green-500/20'
            : 'bg-white/80 border border-white/50'
        }`}>
          {activeTab === 'profile' && (
            <div>
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Profile Information
              </h3>
              <div className="space-y-3">
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Name</p>
                  <p className={`text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {user?.name || 'User'}
                  </p>
                </div>
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Email</p>
                  <p className={`text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {user?.email}
                  </p>
                </div>
                <button className={`mt-4 px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
                  isDark
                    ? 'bg-blue-600/30 text-blue-400 hover:bg-blue-600/50'
                    : 'bg-blue-500/30 text-blue-600 hover:bg-blue-500/50'
                }`}>
                  Edit Profile
                </button>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div>
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Recent Activity
              </h3>
              <div className={`space-y-3 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-700/50' : 'bg-white/50'}`}>
                  <p className="font-medium">Logged in</p>
                  <p className="text-xs mt-1">Today at 2:30 PM</p>
                </div>
                <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-700/50' : 'bg-white/50'}`}>
                  <p className="font-medium">Converted USD to EUR</p>
                  <p className="text-xs mt-1">Today at 1:15 PM</p>
                </div>
                <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-700/50' : 'bg-white/50'}`}>
                  <p className="font-medium">Viewed Bitcoin chart</p>
                  <p className="text-xs mt-1">Yesterday at 9:45 AM</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div>
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Preferences
              </h3>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>
                    Email notifications
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>
                    Price alerts
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5" />
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>
                    Marketing emails
                  </span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Security Settings
              </h3>
              <div className="space-y-3">
                <button className={`w-full px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
                  isDark
                    ? 'bg-yellow-600/30 text-yellow-400 hover:bg-yellow-600/50'
                    : 'bg-yellow-500/30 text-yellow-600 hover:bg-yellow-500/50'
                }`}>
                  Change Password
                </button>
                <button className={`w-full px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
                  isDark
                    ? 'bg-blue-600/30 text-blue-400 hover:bg-blue-600/50'
                    : 'bg-blue-500/30 text-blue-600 hover:bg-blue-500/50'
                }`}>
                  Enable 2FA
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
