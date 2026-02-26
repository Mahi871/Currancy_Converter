import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useTheme } from '../context/ThemeContext'

function PriceChart({ cryptoId = 'bitcoin', cryptoName = 'Bitcoin', days = 30 }) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const { isDark } = useTheme()

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${cryptoId}/market_chart?vs_currency=usd&days=${days}`
        )
        const result = await response.json()

        // Convert price data to chart format
        const chartData = result.prices.map((price) => ({
          date: new Date(price[0]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          price: Math.round(price[1] * 100) / 100,
          fullDate: new Date(price[0]),
        }))

        // Sample data if too many points (max 30 points for clarity)
        const step = Math.ceil(chartData.length / 30)
        const sampledData = chartData.filter((_, i) => i % step === 0 || i === chartData.length - 1)

        setData(sampledData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching chart data:', error)
        setLoading(false)
      }
    }

    fetchChartData()
  }, [cryptoId, days])

  if (loading) {
    return (
      <div className={`w-full h-80 flex items-center justify-center rounded-lg ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Loading chart...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className={`w-full h-80 flex items-center justify-center rounded-lg ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>No chart data available</p>
      </div>
    )
  }

  return (
    <div className={`w-full p-6 rounded-lg ${isDark ? 'bg-slate-800/80' : 'bg-gray-50'}`}>
      <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {cryptoName} Price Chart ({days} Days)
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e5e7eb'} />
          <XAxis
            dataKey="date"
            stroke={isDark ? '#94a3b8' : '#6b7280'}
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke={isDark ? '#94a3b8' : '#6b7280'}
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value.toLocaleString()}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              border: `1px solid ${isDark ? '#475569' : '#e5e7eb'}`,
              borderRadius: '8px',
            }}
            labelStyle={{ color: isDark ? '#e2e8f0' : '#1f2937' }}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
              color: isDark ? '#cbd5e1' : '#374151',
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke={isDark ? '#06b6d4' : '#3b82f6'}
            dot={false}
            strokeWidth={2}
            isAnimationActive={true}
            name={`${cryptoName} Price (USD)`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PriceChart
