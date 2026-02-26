import React from 'react'
import { useTheme } from '../context/ThemeContext'

function Hero() {
  const { isDark } = useTheme()

  const features = [
    { icon: '🔄', title: 'Real-Time Exchange', desc: 'Live currency conversion rates' },
    { icon: '💰', title: 'Multi-Currency', desc: 'Convert between 150+ currencies' },
    { icon: '📊', title: 'Market Data', desc: 'Track cryptocurrency prices' },
    { icon: '🔒', title: 'Secure', desc: 'Your data is never stored' },
  ]

  return (
    <div className={`transition-all duration-300 min-h-screen flex flex-col ${isDark ? 'bg-gradient-to-b from-purple-900/30 to-slate-900/20' : 'bg-gradient-to-b from-white/30 to-white/10'}`}>
      {/* Hero Section */}
      <div className="flex-1 py-8 sm:py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            💱 Currency & Crypto Hub
          </h1>
          <p className={`text-base sm:text-lg md:text-xl mb-6 sm:mb-8 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
            Your all-in-one platform for currency conversion and cryptocurrency tracking
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
            {[
              { number: '150+', label: 'Currencies' },
              { number: '5000+', label: 'Cryptos' },
              { number: '240M+', label: 'Daily Users' },
              { number: '99.9%', label: 'Uptime' },
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className={`p-3 sm:p-4 rounded-lg transition-all duration-300 hover:scale-105 ${isDark ? 'bg-gradient-to-br from-purple-700/40 to-blue-700/40 border border-purple-500/50' : 'bg-gradient-to-br from-white/40 to-blue-200/30 border border-white/40'}`}
              >
                <div className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-cyan-300' : 'text-slate-900'}`}>
                  {stat.number}
                </div>
                <div className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="flex-1 py-8 sm:py-12 md:py-16 px-4 w-full">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Why Choose CurrencyHub?
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`p-4 sm:p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 cursor-pointer ${isDark ? 'bg-gradient-to-br from-blue-700/30 to-purple-700/30 border border-cyan-500/30 hover:border-cyan-400' : 'bg-gradient-to-br from-white/30 to-blue-200/20 border border-white/50 hover:border-white/80 hover:shadow-lg hover:shadow-blue-300/20'}`}
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{feature.icon}</div>
                <h3 className={`text-base sm:text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {feature.title}
                </h3>
                <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
