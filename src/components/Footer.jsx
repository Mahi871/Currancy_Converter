import React from 'react'
import { useTheme } from '../context/ThemeContext'

function Footer() {
  const { isDark } = useTheme()
  const currentYear = new Date().getFullYear()

  return (
    <footer className={`transition-all duration-300 ${isDark ? 'bg-gradient-to-b from-slate-900 to-purple-900/40 border-t border-purple-500/30' : 'bg-gradient-to-b from-blue-600/20 to-purple-600/20 border-t border-white/30'}`}>
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
          
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 mb-4 md:mb-0">
            <h3 className={`text-lg sm:text-xl font-bold mb-3 sm:mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              💱 CurrencyHub
            </h3>
            <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
              Your trusted platform for currency conversion and crypto tracking.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-bold mb-2 sm:mb-4 text-sm sm:text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>Quick Links</h4>
            <ul className={`space-y-1 sm:space-y-2 text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Home</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Features</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Rates</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>API</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className={`font-bold mb-2 sm:mb-4 text-sm sm:text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>Company</h4>
            <ul className={`space-y-1 sm:space-y-2 text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>About Us</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Blog</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Contact</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Privacy</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className={`font-bold mb-2 sm:mb-4 text-sm sm:text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>Support</h4>
            <ul className={`space-y-1 sm:space-y-2 text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Help Center</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>FAQ</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Terms</a></li>
              <li><a href="#" className={`hover:${isDark ? 'text-blue-400' : 'text-blue-200'} transition`}>Status</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t ${isDark ? 'border-gray-700' : 'border-white/20'} py-6 sm:py-8`}></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
            © {currentYear} CurrencyHub. All rights reserved.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <a 
              href="/admin" 
              className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-300 ${
                isDark
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-500 hover:to-orange-500'
                  : 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600'
              }`}
            >
              Admin Panel
            </a>
            <a 
              href="/user-dashboard" 
              className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-300 ${
                isDark
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-500 hover:to-emerald-500'
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
              }`}
            >
              User Access
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
