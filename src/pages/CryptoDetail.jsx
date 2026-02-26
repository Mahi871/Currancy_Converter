import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useTimezone } from '../context/TimezoneContext'
import CandlestickChart from '../components/CandlestickChart'

function CryptoDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const { timeInterval, setTimeInterval, timeIntervals } = useTimezone()
  const [crypto, setCrypto] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCryptoDetail = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
        )
        const data = await response.json()
        setCrypto(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching crypto detail:', error)
        setLoading(false)
      }
    }

    fetchCryptoDetail()
  }, [id])

  if (loading) {
    return (
      <div className={`min-h-screen py-12 px-4 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className={`text-center ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          Loading crypto details...
        </div>
      </div>
    )
  }

  if (!crypto) {
    return (
      <div className={`min-h-screen py-12 px-4 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className={`text-center ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          Crypto not found
        </div>
      </div>
    )
  }

  const price = crypto.market_data?.current_price?.usd || 0
  const change24h = crypto.market_data?.price_change_percentage_24h || 0
  const marketCap = crypto.market_data?.market_cap?.usd || 0
  const volume = crypto.market_data?.total_volume?.usd || 0
  const allTimeHigh = crypto.market_data?.ath?.usd || 0
  const allTimeLow = crypto.market_data?.atl?.usd || 0

  return (
    <div className={`min-h-screen py-12 px-4 transition-all duration-300 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className={`mb-6 px-4 py-2 rounded-lg font-medium transition ${
            isDark
              ? 'bg-slate-800 text-cyan-300 hover:bg-slate-700'
              : 'bg-gray-100 text-indigo-600 hover:bg-gray-200'
          }`}
        >
          ← Back to Home
        </button>

        {/* Header */}
        <div className={`p-6 rounded-lg mb-6 ${isDark ? 'bg-slate-800/80' : 'bg-gray-50'}`}>
          <div className="flex items-center gap-4 mb-4">
            {crypto.image?.large && (
              <img src={crypto.image.large} alt={crypto.name} className="w-16 h-16" />
            )}
            <div>
              <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {crypto.name} <span className="text-2xl text-gray-500">({crypto.symbol?.toUpperCase()})</span>
              </h1>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Rank #{crypto.market_cap_rank}
              </p>
            </div>
          </div>

          {/* Price Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className={`p-4 rounded ${isDark ? 'bg-slate-700/50' : 'bg-white border border-gray-200'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Current Price</p>
              <p className={`text-2xl font-bold ${isDark ? 'text-cyan-300' : 'text-green-600'}`}>
                ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div className={`p-4 rounded ${isDark ? 'bg-slate-700/50' : 'bg-white border border-gray-200'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>24h Change</p>
              <p
                className={`text-2xl font-bold ${
                  change24h >= 0
                    ? isDark
                      ? 'text-green-400'
                      : 'text-green-600'
                    : isDark
                    ? 'text-red-400'
                    : 'text-red-600'
                }`}
              >
                {change24h.toFixed(2)}%
              </p>
            </div>

            <div className={`p-4 rounded ${isDark ? 'bg-slate-700/50' : 'bg-white border border-gray-200'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Market Cap</p>
              <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                ${marketCap > 0 ? (marketCap / 1e9).toFixed(2) : '0'}B
              </p>
            </div>

            <div className={`p-4 rounded ${isDark ? 'bg-slate-700/50' : 'bg-white border border-gray-200'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>24h Volume</p>
              <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                ${volume > 0 ? (volume / 1e9).toFixed(2) : '0'}B
              </p>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className={`p-6 rounded-lg mb-6 ${isDark ? 'bg-slate-800/80' : 'bg-gray-50'}`}>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Additional Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>All Time High</p>
              <p className={`text-xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                ${allTimeHigh.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div>
              <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>All Time Low</p>
              <p className={`text-xl font-bold ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                ${allTimeLow.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div>
              <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Supply</p>
              <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {crypto.market_data?.total_supply
                  ? crypto.market_data.total_supply.toLocaleString('en-US', { maximumFractionDigits: 0 })
                  : 'N/A'}
              </p>
            </div>

            <div>
              <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Circulating Supply</p>
              <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {crypto.market_data?.circulating_supply
                  ? crypto.market_data.circulating_supply.toLocaleString('en-US', { maximumFractionDigits: 0 })
                  : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Price Chart */}
        <div className={`p-6 rounded-lg mb-6 ${isDark ? 'bg-slate-800/80' : 'bg-gray-50'}`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              📊 Candlestick Chart
            </h2>
            <div className="flex gap-2">
              {timeIntervals.map((interval) => (
                <button
                  key={interval.value}
                  onClick={() => setTimeInterval(interval.value)}
                  className={`px-3 py-1 rounded text-sm font-semibold transition duration-300 ${
                    timeInterval === interval.value
                      ? isDark
                        ? 'bg-cyan-600 text-white'
                        : 'bg-blue-600 text-white'
                      : isDark
                      ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {interval.label}
                </button>
              ))}
            </div>
          </div>
          <CandlestickChart 
            cryptoId={id} 
            cryptoName={crypto?.name} 
            timeInterval={timeInterval} 
          />
        </div>

        {/* Description */}
        {crypto.description?.en && (
          <div className={`p-6 rounded-lg ${isDark ? 'bg-slate-800/80' : 'bg-gray-50'}`}>
            <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              About {crypto.name}
            </h2>
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
              {crypto.description.en.replace(/<[^>]*>/g, '')}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CryptoDetail
