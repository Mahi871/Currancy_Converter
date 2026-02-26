import React from 'react'
import { useTheme } from '../context/ThemeContext'

function About() {
  const { isDark } = useTheme()

  return (
    <section id="about" className={`py-12 px-4 transition-all duration-300 ${isDark ? 'bg-slate-900/5' : 'bg-white/0'}`}>
      <div className="max-w-4xl mx-auto">
        <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>About CurrencyHub</h2>
        <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
          CurrencyHub is a lightweight currency converter and crypto tracker built to provide
          real-time exchange rates and market data. We combine reliable APIs with a responsive
          UI so you can convert currencies and follow crypto prices quickly.
        </p>

        <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Mission</h3>
        <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'} mb-6`}>Empower users with accurate, up-to-date exchange information and easy-to-use tools.</p>

        <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Team</h3>
        <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>A small, focused team building clean fintech UI/UX experiments.</p>
      </div>
    </section>
  )
}

export default About
