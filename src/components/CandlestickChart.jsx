import React, { useState, useEffect } from 'react'
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useTimezone } from '../context/TimezoneContext'

const CandlestickChart = ({
  cryptoId = 'bitcoin',
  cryptoName = 'Bitcoin',
  timeInterval = '1h',
}) => {
  const { isDark } = useTheme()
  const { timezone } = useTimezone()
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCandleData = async () => {
      try {
        setLoading(true)
        setError(null)

        let days = 7
        let endpoint = ''

        // Determine endpoint based on interval
        if (timeInterval === '1s') {
          days = 1
          endpoint = `/coins/${cryptoId}/market_chart?vs_currency=usd&days=1`
        } else if (timeInterval === '1m') {
          days = 1
          endpoint = `/coins/${cryptoId}/market_chart?vs_currency=usd&days=1`
        } else if (timeInterval === '1h') {
          days = 7
          endpoint = `/coins/${cryptoId}/market_chart?vs_currency=usd&days=7`
        } else if (timeInterval === '1d') {
          days = 365
          endpoint = `/coins/${cryptoId}/market_chart?vs_currency=usd&days=365`
        }

        const response = await fetch(
          `https://api.coingecko.com/api/v3${endpoint}`
        )
        
        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`)
        }

        const data = await response.json()

        if (!data.prices || data.prices.length === 0) {
          setError('No price data available')
          setChartData([])
          return
        }

        // Group prices into candles
        const interval = getIntervalMS(timeInterval)
        const grouped = {}

        data.prices.forEach(([timestamp, price]) => {
          const bucketTime = Math.floor(timestamp / interval) * interval
          if (!grouped[bucketTime]) {
            grouped[bucketTime] = []
          }
          grouped[bucketTime].push(price)
        })

        // Create OHLC candles
        const processedData = Object.entries(grouped)
          .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
          .slice(-40) // Last 40 candles for better readability
          .map(([time, prices]) => {
            const sorted = [...prices].sort((a, b) => a - b)
            const open = prices[0]
            const close = prices[prices.length - 1]
            const high = Math.max(...prices)
            const low = Math.min(...prices)

            return {
              time: parseInt(time),
              timeStr: formatTime(new Date(parseInt(time)), timezone),
              open: parseFloat(open.toFixed(2)),
              close: parseFloat(close.toFixed(2)),
              high: parseFloat(high.toFixed(2)),
              low: parseFloat(low.toFixed(2)),
              avgPrice: parseFloat(((open + close) / 2).toFixed(2)),
              range: parseFloat((high - low).toFixed(2)),
            }
          })

        setChartData(processedData)
      } catch (err) {
        console.error('Error fetching candle data:', err)
        setError(err.message)
        setChartData([])
      } finally {
        setLoading(false)
      }
    }

    fetchCandleData()
  }, [cryptoId, timeInterval, timezone])

  const getIntervalMS = (interval) => {
    switch (interval) {
      case '1s':
        return 1000
      case '1m':
        return 60000
      case '1h':
        return 3600000
      case '1d':
        return 86400000
      default:
        return 3600000
    }
  }

  const formatTime = (date, tz) => {
    try {
      const tzMap = {
        UTC: 'UTC',
        EST: 'America/New_York',
        CST: 'America/Chicago',
        MST: 'America/Denver',
        PST: 'America/Los_Angeles',
        IST: 'Asia/Kolkata',
        CET: 'Europe/Paris',
        JST: 'Asia/Tokyo',
        AEST: 'Australia/Sydney',
        SGT: 'Asia/Singapore',
      }

      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tzMap[tz] || 'UTC',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })

      return formatter.format(date)
    } catch (e) {
      return date.toLocaleString()
    }
  }

  if (loading) {
    return (
      <div
        className={`h-96 flex items-center justify-center rounded-lg ${
          isDark ? 'bg-slate-700/30' : 'bg-white/30'
        }`}
      >
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          ⏳ Loading candlestick chart...
        </p>
      </div>
    )
  }

  if (error || chartData.length === 0) {
    return (
      <div
        className={`h-96 flex flex-col items-center justify-center rounded-lg p-6 ${
          isDark ? 'bg-slate-700/30' : 'bg-white/30'
        }`}
      >
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-center`}>
          {error ? `❌ ${error}` : `📊 No candlestick data available for ${timeInterval}`}
        </p>
        <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          Try a different time interval
        </p>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className={`mb-4 p-3 rounded text-sm ${isDark ? 'bg-slate-700/30' : 'bg-white/30'}`}>
        <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          <span className={`${isDark ? 'text-cyan-300' : 'text-blue-600'} font-semibold`}>
            {chartData.length}
          </span>{' '}
          candles • Timezone:{' '}
          <span className={`${isDark ? 'text-cyan-300' : 'text-blue-600'} font-semibold`}>
            {timezone}
          </span>{' '}
          • Interval:{' '}
          <span className={`${isDark ? 'text-cyan-300' : 'text-blue-600'} font-semibold`}>
            {timeInterval}
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <ComposedChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 0, bottom: 80 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDark ? '#374151' : '#e5e7eb'}
            opacity={0.5}
          />
          <XAxis
            dataKey="timeStr"
            angle={-45}
            textAnchor="end"
            height={100}
            interval={Math.floor(chartData.length / 6) || 0}
            tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11 }}
          />
          <YAxis
            tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11 }}
            label={{
              value: 'Price (USD)',
              angle: -90,
              position: 'insideLeft',
              fill: isDark ? '#9ca3af' : '#6b7280',
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              border: `2px solid ${isDark ? '#60a5fa' : '#3b82f6'}`,
              borderRadius: '8px',
            }}
            labelStyle={{ color: isDark ? '#e5e7eb' : '#1f2937', fontWeight: 'bold' }}
            formatter={(value) => `$${value.toFixed(2)}`}
            content={({ active, payload }) => {
              if (active && payload && payload[0]) {
                const data = payload[0].payload
                const isGreen = data.close >= data.open
                return (
                  <div
                    className={`p-3 rounded border-2 ${
                      isDark ? 'bg-slate-900' : 'bg-white'
                    } border-${isGreen ? 'green' : 'red'}-500`}
                  >
                    <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {data.timeStr}
                    </p>
                    <div className="space-y-1 text-xs">
                      <p className={`${isGreen ? 'text-green-400' : 'text-red-400'} font-semibold`}>
                        ○ Open: ${data.open.toFixed(2)}
                      </p>
                      <p className={`${isGreen ? 'text-red-400' : 'text-green-400'} font-semibold`}>
                        ● Close: ${data.close.toFixed(2)}
                      </p>
                      <p className={`${isDark ? 'text-cyan-400' : 'text-blue-600'}`}>
                        ▲ High: ${data.high.toFixed(2)}
                      </p>
                      <p className={`${isDark ? 'text-orange-400' : 'text-orange-600'}`}>
                        ▼ Low: ${data.low.toFixed(2)}
                      </p>
                      <p className={`${isDark ? 'text-purple-400' : 'text-purple-600'} font-semibold border-t pt-1 ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
                        Change: ${(data.close - data.open).toFixed(2)}
                      </p>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />

          {/* High and Low Range as Lines */}
          <Line
            dataKey="high"
            stroke={isDark ? '#10b981' : '#059669'}
            dot={false}
            isAnimationActive={true}
            strokeWidth={1.5}
            name="High"
            opacity={0.6}
          />
          <Line
            dataKey="low"
            stroke={isDark ? '#ef4444' : '#dc2626'}
            dot={false}
            isAnimationActive={true}
            strokeWidth={1.5}
            name="Low"
            opacity={0.6}
          />

          {/* Average Price */}
          <Line
            dataKey="avgPrice"
            stroke={isDark ? '#06b6d4' : '#0891b2'}
            dot={false}
            isAnimationActive={true}
            strokeWidth={2}
            name="Avg Price"
            type="monotone"
          />

          <Legend
            wrapperStyle={{ color: isDark ? '#e5e7eb' : '#1f2937', paddingTop: '20px' }}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className={`mt-4 p-3 rounded text-xs ${isDark ? 'bg-slate-700/20' : 'bg-gray-100'}`}>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
          📊 <span className="font-semibold">Chart Info:</span> Green line = High prices • Red line = Low prices • Cyan line = Average price
        </p>
      </div>
    </div>
  )
}

export default CandlestickChart
