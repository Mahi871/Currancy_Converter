import React, { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

function Chatbot() {
  const { isDark } = useTheme()
  const [isOpen, setIsOpen] = useState(true)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hi! 👋 I\'m your Crypto Assistant. Ask me anything about cryptocurrencies, prices, trends, or blockchain technology!',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Crypto knowledge base
  const getCryptoResponse = (userInput) => {
    const input_ = userInput.toLowerCase()

    const responses = {
      bitcoin: {
        keywords: ['bitcoin', 'btc'],
        response: '💰 Bitcoin (BTC) is the first and most famous cryptocurrency. It was created in 2009 by Satoshi Nakamoto. Key points:\n• Symbol: BTC\n• Max Supply: 21 Million\n• Technology: Proof of Work\n• Market Cap: The largest cryptocurrency\n\nBitcoin is often called "digital gold" and serves as a store of value.',
      },
      ethereum: {
        keywords: ['ethereum', 'eth'],
        response: '⚡ Ethereum (ETH) is a smart contract platform launched in 2015 by Vitalik Buterin. Key points:\n• Symbol: ETH\n• Technology: Proof of Stake (after The Merge)\n• Smart Contracts: Allows decentralized apps (dApps)\n• Gas Fees: Required for transactions\n\nEthereum powers most DeFi and NFT projects.',
      },
      blockchain: {
        keywords: ['blockchain', 'block chain'],
        response: '🔗 Blockchain is the technology behind cryptocurrencies:\n• Distributed Ledger: Data stored across many computers\n• Immutable: Records cannot be changed\n• Transparent: All transactions are visible\n• Decentralized: No single authority\n\nIt ensures security and transparency in crypto transactions.',
      },
      price: {
        keywords: ['price', 'cost', 'value', 'how much'],
        response: '📊 To check current prices:\n• Use the "Live Cryptocurrency Prices" section in this app\n• Search for any cryptocurrency\n• See 24h price changes\n• View market cap\n• Click on any crypto for detailed charts\n\nPrices update every minute!',
      },
      defi: {
        keywords: ['defi', 'decentralized finance'],
        response: '🏦 DeFi (Decentralized Finance) provides financial services without traditional intermediaries:\n• Lending & Borrowing\n• Yield Farming\n• Staking\n• Swapping\n• Insurance\n\nPopular DeFi platforms: Uniswap, Aave, Compound.',
      },
      nft: {
        keywords: ['nft', 'non-fungible'],
        response: '🎨 NFTs (Non-Fungible Tokens) are unique digital assets:\n• Cannot be replicated\n• Owned entirely\n• Uses: Art, Collectibles, Gaming\n• Blockchain verified\n• Can be bought/sold on marketplaces\n\nEach NFT has unique properties and value.',
      },
      altcoin: {
        keywords: ['altcoin', 'alt coin', 'alternative coin'],
        response: '🪙 Altcoins are any cryptocurrencies other than Bitcoin:\n• Ethereum, Ripple, Cardano, etc.\n• Various use cases and technology\n• Different risk levels\n• Often more volatile than Bitcoin\n• Examples: Solana (SOL), Polkadot (DOT)\n\nDo your research before investing.',
      },
      gas: {
        keywords: ['gas', 'gas fee'],
        response: '⛽ Gas fees are transaction costs on blockchain networks:\n• Ethereum: Measured in "Gwei"\n• Higher demand = Higher fees\n• Pays for computation\n• Varies by network and time\n• Layer 2 solutions offer lower fees\n\nCheck gas prices before major transactions.',
      },
      wallet: {
        keywords: ['wallet', 'cold wallet', 'hot wallet'],
        response: '💼 Crypto Wallets store your cryptocurrencies:\n• Hot Wallets: Online, convenient but riskier\n• Cold Wallets: Offline, more secure\n• Types: MetaMask, Hardware wallets, Paper wallets\n• Private Key: Keep it secret always!\n• Seed Phrase: Recovery option\n\nSecurity is crucial for protecting your assets.',
      },
      secuirty: {
        keywords: ['security', 'secure', 'safe', 'hack'],
        response: '🔒 Crypto Security Tips:\n• Never share private keys\n• Use strong passwords\n• Enable 2FA (Two-Factor Authentication)\n• Use hardware wallets for large amounts\n• Be cautious of phishing attacks\n• Verify smart contract addresses\n• Research before investing\n\nYour security is your responsibility!',
      },
      staking: {
        keywords: ['staking', 'stake'],
        response: '💎 Staking is earning rewards by holding crypto:\n• Lock crypto in a validator\n• Earn percentage rewards\n• Proof of Stake networks use it\n• Example: Ethereum staking\n• Annual Percentage Yield (APY) varies\n\nGreat for passive income on holdings!',
      },
      mining: {
        keywords: ['mining', 'miner'],
        response: '⛏️ Crypto Mining validates transactions:\n• Proof of Work: Requires powerful computers\n• Bitcoin & Ethereum (old): Uses PoW\n• Miners get block rewards\n• Electricity costs are significant\n• Pools: Mine with others\n• Alternative: Staking (more eco-friendly)\n\nMining difficulty increases over time.',
      },
    }

    // Check user input against knowledge base
    for (const key in responses) {
      const keywords = responses[key].keywords
      if (keywords.some((kw) => input_.includes(kw))) {
        return responses[key].response
      }
    }

    // Default responses
    if (
      input_.includes('hello') ||
      input_.includes('hi') ||
      input_.includes('hey')
    ) {
      return '👋 Hello! I\'m your Crypto Assistant. Feel free to ask me about cryptocurrencies, blockchain, DeFi, NFTs, security, and more!'
    }

    if (input_.includes('help') || input_.includes('what can')) {
      return '📚 I can help you with:\n• Bitcoin, Ethereum, and other cryptocurrencies\n• Blockchain technology\n• DeFi (Decentralized Finance)\n• NFTs\n• Crypto Security\n• Gas Fees\n• Wallets\n• Staking & Mining\n• Market trends\n\nJust ask me anything! 😊'
    }

    if (input_.includes('thank') || input_.includes('thanks')) {
      return '😊 You\'re welcome! Feel free to ask me more questions about crypto anytime!'
    }

    return 'I\'m still learning! 🤖 Could you ask me about cryptocurrencies, blockchain, DeFi, NFTs, wallets, security, staking, or mining? I have knowledge on these topics!'
  }

  const handleSendMessage = (e) => {
    e.preventDefault()

    if (!input.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getCryptoResponse(input)
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
      setLoading(false)
    }, 500)
  }

  return (
    <div
      className={`flex flex-col h-full rounded-lg shadow-2xl border transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-slate-800/80 to-purple-900/40 border-purple-500/30'
          : 'bg-gradient-to-br from-white/90 to-blue-100/40 border-white/50'
      }`}
    >
      {/* Header */}
      <div
        className={`p-4 border-b transition-all duration-300 ${
          isDark ? 'border-purple-500/30' : 'border-white/20'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <div>
              <h3 className={`font-bold text-sm sm:text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Crypto Assistant
              </h3>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Ask me anything about crypto
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-1 rounded transition duration-300 ${
              isDark
                ? 'hover:bg-purple-600/30 text-gray-400 hover:text-white'
                : 'hover:bg-white/30 text-gray-600 hover:text-slate-900'
            }`}
          >
            {isOpen ? '▼' : '▲'}
          </button>
        </div>
      </div>

      {/* Messages Area */}
      {isOpen && (
        <>
          <div
            className={`flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 message-container ${
              isDark ? 'bg-slate-800/40' : 'bg-white/50'
            }`}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs sm:max-w-sm lg:max-w-md px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-xs sm:text-sm transition-all duration-300 ${
                    message.sender === 'user'
                      ? isDark
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                        : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      : isDark
                      ? 'bg-slate-700/60 text-gray-200 border border-purple-500/30'
                      : 'bg-white/60 text-slate-900 border border-gray-200'
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{message.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div
                  className={`max-w-xs px-4 py-3 rounded-lg ${
                    isDark
                      ? 'bg-slate-700/60 text-gray-200 border border-purple-500/30'
                      : 'bg-white/60 text-slate-900 border border-gray-200'
                  }`}
                >
                  <div className="flex gap-2 items-center">
                    <span className="w-2 h-2 bg-current rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-current rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-current rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div
            className={`border-t p-3 sm:p-4 transition-all duration-300 ${
              isDark ? 'border-purple-500/30' : 'border-white/20'
            }`}
          >
            <form onSubmit={handleSendMessage} className="flex gap-2 sm:gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about crypto..."
                className={`flex-1 px-3 py-2 text-xs sm:text-sm rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                  isDark
                    ? 'bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400 focus:ring-cyan-400'
                    : 'bg-white/50 border-white/50 text-slate-900 placeholder-gray-500 focus:ring-blue-400'
                }`}
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className={`px-3 sm:px-4 py-2 rounded-lg font-bold transition-all duration-300 text-xs sm:text-sm ${
                  loading || !input.trim()
                    ? 'opacity-50 cursor-not-allowed'
                    : isDark
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500'
                    : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
                }`}
              >
                Send
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  )
}

export default Chatbot
