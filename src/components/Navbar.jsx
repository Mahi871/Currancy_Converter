import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import QuickSearch from './QuickSearch'

function Navbar({ allCurrencies = [] }) {
  const { isDark, toggleTheme } = useTheme()
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    navigate('/login')
  }

  return (
    <nav className={`w-full backdrop-blur-md border-b sticky top-0 z-50 shadow-lg transition-all duration-300 ${
      isDark 
        ? 'bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 border-purple-700/50' 
        : 'bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 border-white/20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo and Brand */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl">💱</div>
            <Link to="/" className={`${isDark ? 'text-white' : 'text-slate-900'} font-bold text-xl hover:opacity-80 transition`}>
              CurrencyHub
            </Link>
          </div>

          {/* Navigation Links - Hidden on small screens, visible on md and up */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`transition duration-300 font-medium pb-2 border-b-2 ${
                isActive('/') 
                  ? isDark ? 'text-yellow-300 border-yellow-300' : 'text-slate-900 border-slate-900'
                  : isDark ? 'text-white hover:text-yellow-200 border-transparent hover:border-yellow-200' : 'text-slate-900 hover:text-yellow-700 border-transparent hover:border-yellow-700'
              }`}>
                Home
              </Link>
              <Link to="/about" className={`transition duration-300 font-medium pb-2 border-b-2 ${
                isActive('/about')
                  ? isDark ? 'text-yellow-300 border-yellow-300' : 'text-slate-900 border-slate-900'
                  : isDark ? 'text-white hover:text-yellow-200 border-transparent hover:border-yellow-200' : 'text-slate-900 hover:text-yellow-700 border-transparent hover:border-yellow-700'
              }`}>
                About
              </Link>
              <Link to="/contact" className={`transition duration-300 font-medium pb-2 border-b-2 ${
                isActive('/contact')
                  ? isDark ? 'text-yellow-300 border-yellow-300' : 'text-slate-900 border-slate-900'
                  : isDark ? 'text-white hover:text-yellow-200 border-transparent hover:border-yellow-200' : 'text-slate-900 hover:text-yellow-700 border-transparent hover:border-yellow-700'
              }`}>
                Contact
              </Link>
            </div>
          )}

          {/* Center: Quick Search */}
          <div className="hidden lg:flex items-center space-x-3">
            <QuickSearch allCurrencies={allCurrencies} />
          </div>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition duration-300 shadow-md ${
                isDark
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-900 hover:from-yellow-300 hover:to-orange-300'
                  : 'bg-gradient-to-r from-indigo-400/70 to-purple-400/70 text-yellow-200 hover:from-indigo-500/80 hover:to-purple-500/80'
              }`}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            {/* User Profile Dropdown or Auth Buttons */}
            {isAuthenticated ? (
              <div className="relative">
                {/* Profile Button */}
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`px-4 py-2 rounded-lg font-bold transition duration-300 shadow-md hover:shadow-lg flex items-center gap-2 ${
                    isDark
                      ? 'bg-gradient-to-r from-purple-600/50 to-blue-600/50 text-white hover:from-purple-500/70 hover:to-blue-500/70'
                      : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white hover:from-blue-500 hover:to-purple-500'
                  }`}
                >
                  👤 {user?.email?.split('@')[0] || 'User'}
                </button>

                {/* Dropdown Menu */}
                {showUserMenu && (
                  <div
                    className={`absolute right-0 mt-2 w-48 rounded-lg shadow-xl transition-all duration-300 ${
                      isDark ? 'bg-slate-800 border border-purple-500/30' : 'bg-white border border-gray-300'
                    }`}
                  >
                    {/* User Info Section */}
                    <div
                      className={`px-4 py-3 border-b ${
                        isDark ? 'border-purple-500/20 text-gray-300' : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      <p className="text-sm font-medium">👤 Profile</p>
                      <p className="text-xs truncate">{user?.email || 'user@example.com'}</p>
                    </div>

                    {/* Menu Items */}
                    <Link
                      to="/"
                      onClick={() => setShowUserMenu(false)}
                      className={`block px-4 py-3 text-sm font-medium transition duration-300 ${
                        isDark
                          ? 'text-gray-300 hover:bg-purple-600/30 hover:text-white'
                          : 'text-gray-700 hover:bg-blue-100'
                      }`}
                    >
                      🏠 Home
                    </Link>
                    <Link
                      to="/about"
                      onClick={() => setShowUserMenu(false)}
                      className={`block px-4 py-3 text-sm font-medium transition duration-300 ${
                        isDark
                          ? 'text-gray-300 hover:bg-purple-600/30 hover:text-white'
                          : 'text-gray-700 hover:bg-blue-100'
                      }`}
                    >
                      ℹ️ About
                    </Link>

                    {/* Logout Button */}
                    <button
                      onClick={handleLogout}
                      className={`w-full text-left px-4 py-3 text-sm font-bold transition duration-300 border-t ${
                        isDark
                          ? 'border-purple-500/20 text-red-400 hover:bg-red-600/30 hover:text-red-300'
                          : 'border-gray-200 text-red-600 hover:bg-red-100'
                      }`}
                    >
                      🚪 Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Login Button */}
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-lg font-bold transition duration-300 shadow-md hover:shadow-lg hidden sm:block ${
                    isDark
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500'
                      : 'bg-gradient-to-r from-blue-400 to-cyan-400 text-white hover:from-blue-500 hover:to-cyan-500'
                  }`}
                >
                  Login
                </Link>
                {/* Register Button */}
                <Link
                  to="/register"
                  className={`px-4 py-2 rounded-lg font-bold transition duration-300 shadow-md hover:shadow-lg hidden sm:block ${
                    isDark
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-500 hover:to-emerald-500'
                      : 'bg-gradient-to-r from-green-400 to-emerald-400 text-white hover:from-green-500 hover:to-emerald-500'
                  }`}
                >
                  Sign Up
                </Link>
              </>
            )}

            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${isDark ? 'text-white hover:text-yellow-200' : 'text-slate-900 hover:text-yellow-700'} transition duration-300 text-xl hidden sm:block`}
              title="Follow on Twitter"
            >
              𝕏
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`px-4 py-2 rounded-lg font-bold transition duration-300 shadow-md hover:shadow-lg hidden sm:block ${
                isDark
                  ? 'bg-gradient-to-r from-slate-700 to-purple-700 text-white hover:from-slate-600 hover:to-purple-600'
                  : 'bg-gradient-to-r from-white/60 to-blue-200/50 text-purple-700 hover:from-white/80 hover:to-blue-300/70'
              }`}
            >
              Follow
            </a>
          </div>

          {/* Mobile Menu Button */}
          {isAuthenticated && (
            <div className="md:hidden">
              <button 
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className={`p-2 rounded-lg transition duration-300 ${
                  isDark ? 'text-white hover:text-yellow-200' : 'text-slate-900 hover:text-yellow-700'
                }`}
              >
                ☰
              </button>
              
              {/* Mobile Menu Dropdown */}
              {showMobileMenu && (
                <div
                  className={`absolute left-0 right-0 top-16 rounded-b-lg shadow-xl transition-all duration-300 ${
                    isDark ? 'bg-slate-800 border-t border-purple-500/30' : 'bg-white border-t border-gray-300'
                  }`}
                >
                  <Link
                    to="/"
                    onClick={() => setShowMobileMenu(false)}
                    className={`block px-4 py-3 text-sm font-medium transition duration-300 border-b ${
                      isActive('/')
                        ? isDark ? 'bg-purple-600/30 text-yellow-300' : 'bg-blue-100 text-slate-900'
                        : isDark ? 'text-gray-300 hover:bg-purple-600/30 hover:text-white' : 'text-gray-700 hover:bg-blue-100'
                    }`}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setShowMobileMenu(false)}
                    className={`block px-4 py-3 text-sm font-medium transition duration-300 border-b ${
                      isActive('/about')
                        ? isDark ? 'bg-purple-600/30 text-yellow-300' : 'bg-blue-100 text-slate-900'
                        : isDark ? 'text-gray-300 hover:bg-purple-600/30 hover:text-white' : 'text-gray-700 hover:bg-blue-100'
                    }`}
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setShowMobileMenu(false)}
                    className={`block px-4 py-3 text-sm font-medium transition duration-300 ${
                      isActive('/contact')
                        ? isDark ? 'bg-purple-600/30 text-yellow-300' : 'bg-blue-100 text-slate-900'
                        : isDark ? 'text-gray-300 hover:bg-purple-600/30 hover:text-white' : 'text-gray-700 hover:bg-blue-100'
                    }`}
                  >
                    Contact
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

