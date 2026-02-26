import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!email || !password) {
      setError('Email and password are required')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/v1/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Login failed')
        return
      }

      setSuccess('Login successful! Redirecting...')
      login(data.data.user, data.data.token)
      // Use replace to avoid browser back button going to login
      setTimeout(() => navigate('/', { replace: true }), 500)
    } catch (err) {
      setError('Connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }



  return (
    <div
      className={`min-h-screen flex items-center justify-center py-12 px-4 transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900'
          : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
      }`}
    >
      <div className="w-full max-w-md px-4">
        <div
          className={`rounded-lg shadow-2xl p-8 backdrop-blur-sm transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-br from-slate-800/80 to-blue-900/40 border border-blue-500/30'
              : 'bg-white/90 border border-white/50'
          }`}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Welcome Back
            </h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
              Sign in to your account
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-600 text-sm">
              ❌ {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-600 text-sm">
              ✅ {success}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                  isDark
                    ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/50'
                    : 'bg-white/50 border-gray-300 text-slate-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/30'
                }`}
              />
            </div>

            {/* Password Input */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                  isDark
                    ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/50'
                    : 'bg-white/50 border-gray-300 text-slate-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/30'
                }`}
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className={`flex items-center gap-2 cursor-pointer ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                <input
                  type="checkbox"
                  className="rounded"
                />
                Remember me
              </label>
              <Link
                to="/"
                className={`transition-colors duration-300 ${
                  isDark ? 'text-cyan-400 hover:text-cyan-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 ${
                loading
                  ? 'opacity-50 cursor-not-allowed'
                  : isDark
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500'
                    : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
              }`}
            >
              {loading ? 'Signing In...' : '🔓 Sign In'}
            </button>
          </form>



          {/* Sign Up Link */}
          <p className={`text-center text-sm mt-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Don't have an account?{' '}
            <Link
              to="/register"
              className={`font-bold transition-colors duration-300 ${
                isDark ? 'text-green-400 hover:text-green-300' : 'text-green-600 hover:text-green-700'
              }`}
            >
              Sign up now
            </Link>
          </p>
        </div>

        {/* Footer Info */}
        <div className={`mt-8 text-center text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
          <p>🔐 Your login is 100% secure and encrypted</p>
        </div>
      </div>
    </div>
  )
}

export default Login
