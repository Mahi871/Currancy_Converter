import React, { useId } from 'react'
import 'tailwindcss'
import { useTheme } from '../context/ThemeContext'

function Input({ 
  lable,
  amount,
  onAmountChange,
  onCurrencyChange,
  currancyOptions = [],
  selectedCurrency = 'usd',
  amoutDisabled = false,
  currancyDisabled = false,
  className = '' 
}) {
  const amountInputId = useId()
  const { isDark } = useTheme()

  return (
    <div className={`p-3 sm:p-4 rounded-lg text-xs sm:text-sm flex flex-col sm:flex-row gap-3 transition-all duration-300 shadow-md ${
      isDark 
        ? 'bg-gradient-to-r from-slate-700/80 to-purple-800/40 text-white border border-purple-500/30' 
        : 'bg-gradient-to-r from-white/60 to-blue-100/40 border border-white/50'
    } ${className}`}>
      <div className="w-full sm:w-1/2">
        <label className={`mb-2 inline-block transition-colors duration-300 ${isDark ? 'text-gray-300' : 'text-black/40'}`} htmlFor={amountInputId}>
          {lable}
        </label>
        <input 
          className={`outline-none w-full py-2 px-2 rounded transition-all duration-300 ${
            isDark 
              ? 'bg-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400' 
              : 'bg-white/50 text-gray-900 placeholder-gray-600 focus:ring-2 focus:ring-blue-400'
          }`} 
          type="number" 
          placeholder="Amount" 
          disabled={amoutDisabled} 
          value={amount} 
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))} 
        />
      </div>

      <div id={amountInputId} className="w-full sm:w-1/2 flex flex-col justify-between">
        <p className={`mb-2 transition-colors duration-300 text-xs ${isDark ? 'text-gray-300' : 'text-black/40'}`}>
          Currency Type
        </p>
        <select 
          className={`rounded-lg px-3 py-2 border cursor-pointer outline-none transition-all duration-300 ${
            isDark 
              ? 'bg-gradient-to-r from-slate-600 to-purple-700 text-white border-purple-400/50 hover:border-cyan-400 focus:ring-2 focus:ring-cyan-400' 
              : 'bg-gradient-to-r from-white/60 to-blue-100/40 text-gray-900 border-white/50 hover:border-blue-400 focus:ring-2 focus:ring-blue-400'
          }`} 
          value={selectedCurrency} 
          disabled={currancyDisabled} 
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currancyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default Input