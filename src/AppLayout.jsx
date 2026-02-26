import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import 'tailwindcss'
import Input from './assets/Input'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { useTheme } from './context/ThemeContext'
import { TimezoneProvider } from './context/TimezoneContext'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/AuthContext'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import CryptoDetail from './pages/CryptoDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import CryptoPrices from './components/CryptoPrices'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import AdminPanel from './pages/AdminPanel'
import UserDashboard from './pages/UserDashboard'

function Converter() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('INR')
  const [convertAmount, setConvertAmount] = useState(0)
  const { isDark } = useTheme()

  const currancyInfo = useCurrencyInfo(from.toUpperCase())
  const option = Object.keys(currancyInfo).sort()

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertAmount(amount)
    setAmount(convertAmount)
  }

  const convert = () => {
    if (amount && currancyInfo[to.toUpperCase()]) {
      setConvertAmount((amount * currancyInfo[to.toUpperCase()]).toFixed(2))
    }
  }

  return (
    <>
      {/* Converter Section with Chatbot */}
      <div
        className={`w-full min-h-screen flex flex-wrap justify-center items-center py-8 sm:py-12 md:py-16 px-4 gap-4 md:gap-6 transition-all duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900'
            : ''
        }`}
        style={!isDark ? { background: 'linear-gradient(135deg, #f0f4ff 0%, #fbf7ff 60%, #ffffff 100%)' } : {}}
      >
        <div className="w-full md:w-auto md:flex-1 md:max-w-md">
          <div
            className={`w-full max-w-md mx-auto border rounded-lg p-4 sm:p-5 md:p-6 backdrop-blur-sm transition-all duration-300 shadow-lg ${
              isDark
                ? 'border-purple-500/40 bg-gradient-to-br from-slate-800/60 to-purple-900/30'
                : 'border-white/50 bg-white/80 text-slate-900'
            }`}
          >
            <h2 className={`text-xl sm:text-2xl font-bold mb-4 text-center transition-all duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              💱 Convert Currency
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                convert()
              }}
            >
              <div className="w-full mb-2 sm:mb-3">
                <Input
                  lable="From"
                  amount={amount}
                  currancyOptions={option}
                  onAmountChange={(amount) => setAmount(amount)}
                  onCurrencyChange={(currency) => setFrom(currency)}
                  selectedCurrency={from}
                />
              </div>

              <div className="relative w-full h-0.5 my-3 sm:my-4">
                <button
                  type="button"
                  className={`absolute left-1/2 -translate-x-1/2 transform -translate-y-1/2 rounded-md px-2 sm:px-3 py-2 text-sm sm:text-base transition-all duration-300 font-bold shadow-md hover:shadow-lg hover:scale-110 ${
                    isDark
                      ? 'border border-cyan-400/30 bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500'
                      : 'border border-white/50 bg-gradient-to-r from-white/50 to-blue-300/50 text-white hover:from-white/70 hover:to-blue-400/70'
                  }`}
                  onClick={swap}
                >
                  ⇅ Swap
                </button>
              </div>

              <div className="w-full mb-4 sm:mb-6">
                <Input
                  lable="To"
                  amount={convertAmount}
                  currancyOptions={option}
                  onCurrencyChange={(currency) => setTo(currency)}
                  selectedCurrency={to}
                  amoutDisabled={true}
                />
              </div>

              <button
                type="submit"
                className={`w-full py-2 sm:py-3 rounded-lg text-sm sm:text-base font-bold transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 ${
                  isDark
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500'
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                }`}
              >
                Convert {from.toUpperCase()} to {to.toUpperCase()}
              </button>
            </form>
          </div>
        </div>

        {/* Chatbot Section */}
        <div className="w-full md:w-80 h-96 flex-shrink-0 hidden md:block">
          <div className="h-full">
            <Chatbot />
          </div>
        </div>
      </div>

      {/* Crypto Prices Section */}
      <div
        className={`w-full py-12 px-4 transition-all duration-300 ${
          isDark ? 'bg-gray-800' : 'bg-white/10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <CryptoPrices />
        </div>
      </div>
    </>
  )
}

function AppRoutes() {
  const currancyInfo = useCurrencyInfo('USD')
  const allCurrencies = Object.keys(currancyInfo).sort()
  const { isAuthenticated } = useAuth()

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <>
                <Navbar allCurrencies={allCurrencies} />
                <Home />
                <Converter />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <>
                <Navbar allCurrencies={allCurrencies} />
                <About />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <>
                <Navbar allCurrencies={allCurrencies} />
                <Contact />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />
        <Route
          path="/crypto/:id"
          element={
            <ProtectedRoute>
              <>
                <Navbar allCurrencies={allCurrencies} />
                <CryptoDetail />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* User Dashboard */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Redirect unknown routes to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}

function AppLayout() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TimezoneProvider>
          <AppRoutes />
        </TimezoneProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppLayout
