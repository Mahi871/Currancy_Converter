require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

// Import utilities and configuration
const Logger = require('./utils/logger')
const HttpResponse = require('./utils/httpResponse')
const constants = require('./config/constants')
const errorHandler = require('./middleware/errorHandler')

// Import routes
const currencyRoutes = require('./routes/currencyRoutes')
const cryptoRoutes = require('./routes/cryptoRoutes')
const userRoutes = require('./routes/userRoutes')
const favoriteRoutes = require('./routes/favoriteRoutes')
const alertRoutes = require('./routes/alertRoutes')

// ========== INITIALIZE EXPRESS ==========
const app = express()

// ========== SECURITY MIDDLEWARE ==========
app.use(helmet())

// ========== CORS CONFIGURATION ==========
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:5176',
    'http://localhost:5177',
    'http://localhost:5178',
    'http://localhost:5179',
    'http://localhost:5180',
    'http://localhost:5181',
  ],
  credentials: true,
}
app.use(cors(corsOptions))

// ========== RATE LIMITING ==========
const limiter = rateLimit({
  windowMs: constants.RATE_LIMIT_WINDOW,
  max: constants.RATE_LIMIT_MAX,
  message: 'Too many requests from this IP, please try again later.',
})
app.use(limiter)

// ========== BODY PARSER MIDDLEWARE ==========
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ========== REQUEST LOGGING ==========
app.use((req, res, next) => {
  Logger.api(req.method, req.path, res.statusCode)
  next()
})

// ========== HEALTH CHECK ENDPOINT ==========
app.get('/api/v1/health', (req, res) => {
  HttpResponse.success(res, { status: 'healthy', timestamp: new Date() }, 'Server is running')
})

// ========== API ROUTES ==========
app.use('/api/v1/currency', currencyRoutes)
app.use('/api/v1/crypto', cryptoRoutes)
app.use('/api/v1/users', userRoutes)
app.use('/api/v1/favorites', favoriteRoutes)
app.use('/api/v1/alerts', alertRoutes)

// ========== 404 HANDLER ==========
app.use((req, res) => {
  HttpResponse.notFound(res, `Route not found: ${req.method} ${req.path}`)
})

// ========== GLOBAL ERROR HANDLER ==========
app.use(errorHandler)

// ========== SERVER STARTUP ==========
const PORT = constants.PORT
const NODE_ENV = constants.NODE_ENV

app.listen(PORT, () => {
  Logger.info(`🚀 Server started successfully`)
  Logger.info(`📌 Port: ${PORT}`)
  Logger.info(`🔧 Environment: ${NODE_ENV}`)
  Logger.info(`✅ CORS enabled for dev ports: 5173-5178`)
  Logger.info(`🛡️  Rate limiting: ${constants.RATE_LIMIT_MAX} req/${Math.floor(constants.RATE_LIMIT_WINDOW / 1000 / 60)}min`)
  console.log(`\n📍 API Base: http://localhost:${PORT}/api/v1\n`)
})

module.exports = app
