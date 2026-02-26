import React, { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

function QuickSearch({ allCurrencies = [] }) {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const { isDark } = useTheme()

  useEffect(() => {
    if (search.length > 0) {
      const filtered = allCurrencies
        .filter(currency => 
          currency.toUpperCase().includes(search.toUpperCase())
        )
        .slice(0, 5)
      setResults(filtered)
      setShowResults(true)
    } else {
      setShowResults(false)
    }
  }, [search, allCurrencies])

  const handleSelect = (currency) => {
    setSearch('')
    setShowResults(false)
    // Parent component will handle the selection
  }

  return (
    <div className="relative hidden md:block w-64">
      <input
        type="text"
        placeholder="🔍 Search currencies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={`w-full px-4 py-2 rounded-lg transition-all duration-300 outline-none ${
          isDark
            ? 'bg-slate-700/50 text-white placeholder-gray-400 border border-purple-500/30 focus:border-cyan-400'
            : 'bg-white/30 text-slate-900 placeholder-gray-500 border border-white/30 focus:border-blue-400'
        }`}
      />
      
      {showResults && results.length > 0 && (
        <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg z-50 transition-all duration-300 ${
          isDark
            ? 'bg-slate-800 border border-purple-500/50'
            : 'bg-white/40 border border-white/50 backdrop-blur-md'
        }`}>
          {results.map((currency, idx) => (
            <div
              key={idx}
              onClick={() => handleSelect(currency)}
              className={`px-4 py-2 cursor-pointer transition-all ${
                isDark
                  ? 'hover:bg-purple-700/50 text-white'
                  : 'hover:bg-white/40 text-slate-900'
              } ${idx === 0 ? 'rounded-t-lg' : ''} ${idx === results.length - 1 ? 'rounded-b-lg' : ''}`}
            >
              {currency}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default QuickSearch
