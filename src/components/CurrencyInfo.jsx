import React from 'react'
import { useTheme } from '../context/ThemeContext'

function CurrencyInfo({ from, to, currencyInfo, convertAmount, amount }) {
  const rate = currencyInfo[to] || 0
  const { isDark } = useTheme()
  
  return (
    <div className={`w-full max-w-md mx-auto border rounded-lg p-6 backdrop-blur-sm transition-all duration-300 ${isDark ? 'bg-white/5 border border-white/5 text-white' : 'bg-white/90 border border-gray-200 text-slate-900'}`}>
      <h2 className={`text-2xl font-bold mb-6 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>💡 Exchange Info</h2>
      
      {/* Current Rate */}
      <div className={`mb-6 p-4 rounded-lg border ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`}>
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm mb-2`}>Current Exchange Rate</p>
        <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          1 {from} = {rate.toFixed(4)} {to}
        </p>
      </div>

      {/* Quick Conversion */}
      <div className={`mb-6 p-4 rounded-lg border ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`}>
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm mb-2`}>Your Conversion</p>
        <div className="flex justify-between items-center">
          <div>
            <p className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{amount || 0}</p>
            <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{from}</p>
          </div>
          <p className="text-2xl">→</p>
          <div>
            <p className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{convertAmount.toFixed(2)}</p>
            <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{to}</p>
          </div>
        </div>
      </div>

      {/* Useful Information */}
      <div className="mb-6">
        <h3 className="font-bold mb-3 text-yellow-200">📚 Did You Know?</h3>
        <ul className="space-y-3 text-sm">
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Exchange rates change every second based on global market demand</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Banks may charge 1-3% fees on top of the exchange rate</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Major currencies: USD, EUR, GBP, JPY, and INR</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Mid-market rates are typically the most accurate reference</span>
          </li>
        </ul>
      </div>

      {/* Tips */}
      <div className="p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
        <h3 className="font-bold mb-2 text-blue-200">💰 Pro Tips</h3>
        <ul className="space-y-2 text-xs">
          <li>• Compare rates before exchanging large amounts</li>
          <li>• Consider exchanging at airports for convenience, not the best rates</li>
          <li>• Use online converters like this for better rates</li>
          <li>• Check real-time rates before important transactions</li>
        </ul>
      </div>
    </div>
  )
}

export default CurrencyInfo
