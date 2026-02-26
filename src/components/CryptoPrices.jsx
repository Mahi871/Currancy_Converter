import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function CryptoPrices() {
  const [cryptos, setCryptos] = useState([])
  const [loading, setLoading] = useState(true)
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchCryptoPrices = async () => {
      try {
        // Fetch top 50 cryptocurrencies
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false'
        )
        const data = await response.json()
        
        const cryptoArray = data.map((crypto) => ({
          name: crypto.name,
          symbol: crypto.symbol.toUpperCase(),
          id: crypto.id,
          image: crypto.image,
          data: {
            usd: crypto.current_price,
            usd_24h_change: crypto.price_change_percentage_24h,
            usd_market_cap: crypto.market_cap,
          },
        }))
        
        setCryptos(cryptoArray)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching crypto prices:', error)
        setLoading(false)
      }
    }

    fetchCryptoPrices()
    const interval = setInterval(fetchCryptoPrices, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className={`text-center py-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
        Loading crypto prices...
      </div>
    )
  }

  // Filter cryptos based on search query
  const filteredCryptos = cryptos.filter((crypto) =>
    crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Show top 5 if no search, otherwise show filtered results
  const displayCryptos = searchQuery === '' ? cryptos.slice(0, 5) : filteredCryptos

  return (
    <div
      className={`rounded-lg p-6 transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-slate-800/80 to-purple-900/30 border border-purple-500/30'
          : 'bg-gradient-to-br from-white/40 to-blue-100/20 border border-white/50 shadow-lg'
      }`}
    >
      <div className="mb-6">
        <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          💰 Live Cryptocurrency Prices
        </h2>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search cryptocurrency by name or symbol (e.g., Bitcoin, BTC)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 ${
              isDark
                ? 'bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none'
                : 'bg-white/50 border-white/50 text-slate-900 placeholder-gray-500 focus:border-blue-400 focus:outline-none'
            }`}
          />
          <span className={`absolute right-4 top-3 text-xl ${isDark ? 'text-cyan-400' : 'text-blue-600'}`}>
            🔍
          </span>
        </div>

        {/* Info Text */}
        <p className={`text-sm mt-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {searchQuery === '' 
            ? '📊 Showing top 5 cryptocurrencies by market cap'
            : `📊 Found ${filteredCryptos.length} cryptocurrency(ies)`
          }
        </p>
      </div>

      {displayCryptos.length === 0 ? (
        <div
          className={`text-center py-12 rounded-lg ${
            isDark ? 'bg-slate-700/30' : 'bg-white/30'
          }`}
        >
          <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            ❌ No cryptocurrencies found
          </p>
          <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Try searching with a different name or symbol
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${isDark ? 'border-gray-700' : 'border-white/20'}`}>
                <th className={`text-left py-3 px-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Cryptocurrency
                </th>
                <th className={`text-right py-3 px-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Price
                </th>
                <th className={`text-right py-3 px-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  24h Change
                </th>
                <th className={`text-right py-3 px-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Market Cap
                </th>
              </tr>
            </thead>
            <tbody>
              {displayCryptos.map((crypto) => (
                <tr
                  key={crypto.id}
                  onClick={() => navigate(`/crypto/${crypto.id}`)}
                  className={`border-b transition-all cursor-pointer ${
                    isDark
                      ? 'border-purple-500/30 hover:bg-purple-700/20'
                      : 'border-white/30 hover:bg-white/30 hover:shadow-md'
                  }`}
                >
                  <td className={`py-3 px-2 font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {crypto.image && (
                      <img
                        src={crypto.image}
                        alt={crypto.name}
                        className="w-6 h-6 rounded-full inline mr-2"
                      />
                    )}
                    <span>{crypto.name}</span>
                    <span className={`ml-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {crypto.symbol}
                    </span>
                  </td>
                  <td className={`text-right py-3 px-2 text-lg font-bold ${isDark ? 'text-green-400' : 'text-green-300'}`}>
                    ${crypto.data.usd?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td
                    className={`text-right py-3 px-2 font-semibold ${
                      crypto.data.usd_24h_change >= 0
                        ? isDark
                          ? 'text-green-400'
                          : 'text-green-300'
                        : isDark
                        ? 'text-red-400'
                        : 'text-red-300'
                    }`}
                  >
                    {crypto.data.usd_24h_change?.toFixed(2)}%
                  </td>
                  <td className={`text-right py-3 px-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-300'}`}>
                    ${crypto.data.usd_market_cap?.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className={`text-xs mt-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
        ⚡ Prices updated every minute | Click any cryptocurrency to view chart and details
      </p>
    </div>
  )
}

export default CryptoPrices
