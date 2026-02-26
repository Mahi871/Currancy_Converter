import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 import "tailwindcss";
 import Input from './assets/Input'
 import useCurrencyInfo from './hooks/useCurrencyInfo'
 import Navbar from './components/Navbar'
 import { useTheme } from './context/ThemeContext'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
 import CryptoPrices from './components/CryptoPrices'
 import Footer from './components/Footer'


function App() {
  const [amount, setAmount] = useState(0)
  const [from , setFrom] = useState("USD")
  const [to , setTo] = useState("INR")
  const [convertAmount , setConvertAmount] = useState(0)
  const { isDark } = useTheme()

  const currancyInfo = useCurrencyInfo(from.toUpperCase())

  const option = Object.keys(currancyInfo).sort()

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertAmount(amount)
    setAmount(convertAmount)
  }

  const convert = () => {
    if (amount && currancyInfo[to.toUpperCase()]) {
      setConvertAmount((amount * currancyInfo[to.toUpperCase()]).toFixed(2))
    }
  }
  
  return (
   <>
    <Navbar allCurrencies={option} />
    
    {/* Home Section */}
    <Home />
    
    {/* Converter Section */}
    <div className={`w-full min-h-screen flex flex-wrap justify-center items-center py-12 transition-all duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900' 
        : ''
    }`} style={!isDark ? {background: 'linear-gradient(135deg, #f0f4ff 0%, #fbf7ff 60%, #ffffff 100%)'} : {}}>
    
    <div className="w-full max-w-md">
      <div className={`w-full max-w-md mx-auto border rounded-lg p-5 backdrop-blur-sm transition-all duration-300 shadow-lg ${
        isDark
          ? 'border-purple-500/40 bg-gradient-to-br from-slate-800/60 to-purple-900/30'
          : 'border-white/50 bg-white/80 text-slate-900'
      }`}>

        <form onSubmit={(e) => {
          e.preventDefault();
          convert()
        }}
        >
          <div className="w-full mb-1">
            <Input
             lable="From"
              amount={amount} 
              currancyOptions={option}
              onAmountChange={(amount) => 
                setAmount(amount)}
              onCurrencyChange={(currency) => 
                setFrom(currency)}
              selectedCurrency={from}
             /> 
          </div>

          <div className=" relative w-full h-0.5">

            <button type="button"  className={`absolute  left-1/2 -translate-x-1/2 transform -translate-y-1/2 rounded-md px-3 py-2 transition-all duration-300 font-bold shadow-md hover:shadow-lg ${
              isDark
                ? 'border border-cyan-400/30 bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500'
                : 'border border-white/50 bg-gradient-to-r from-white/50 to-blue-300/50 text-white hover:from-white/70 hover:to-blue-400/70'
            }`} onClick={swap}>
                  Swap
            </button>
               </div>

          <div className="w-full mt-1 mb-4">
            <Input
             lable="To"
              amount={convertAmount} 
              currancyOptions={option}
              onCurrencyChange={(currency) => 
                setTo(currency)}
               selectedCurrency={to}
               amoutDisabled={true}
                />
                </div>

          <button type="submit" className={`w-full py-3 rounded-md rounded-lg font-bold transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 ${
            isDark
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500'
              : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
          }`}>
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>   
       </form>
      </div>
    </div>

    </div>

    {/* Crypto Prices Section */}
    <div className={`w-full py-12 px-4 transition-all duration-300 ${
      isDark 
        ? 'bg-gray-800' 
        : 'bg-white/10'
    }`}>
      <div className="max-w-6xl mx-auto">
        <CryptoPrices />
      </div>
    </div>

    {/* About Section */}
    <About />

    {/* Contact Section */}
    <Contact />

    {/* Footer */}
    <Footer />
   </>
  )
}

export default App
