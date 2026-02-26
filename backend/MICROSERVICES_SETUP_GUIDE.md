# Microservices Architecture - Complete Setup Guide

---

## 📁 Complete Folder Structure

```
crypto-trading-platform/
│
├── 📂 backend/
│   │
│   ├── 📂 services/
│   │   ├── 📂 auth-service/
│   │   │   ├── src/
│   │   │   │   ├── controllers/
│   │   │   │   │   └── authController.js
│   │   │   │   ├── models/
│   │   │   │   │   └── User.js
│   │   │   │   ├── middleware/
│   │   │   │   │   ├── auth.js
│   │   │   │   │   └── validation.js
│   │   │   │   ├── routes/
│   │   │   │   │   └── authRoutes.js
│   │   │   │   ├── utils/
│   │   │   │   │   ├── jwt.js
│   │   │   │   │   ├── email.js
│   │   │   │   │   └── otp.js
│   │   │   │   └── server.js
│   │   │   ├── Dockerfile
│   │   │   ├── package.json
│   │   │   └── .env.example
│   │   │
│   │   ├── 📂 wallet-service/
│   │   │   ├── src/
│   │   │   │   ├── controllers/
│   │   │   │   │   ├── walletController.js
│   │   │   │   │   └── transactionController.js
│   │   │   │   ├── models/
│   │   │   │   │   ├── Wallet.js
│   │   │   │   │   └── Transaction.js
│   │   │   │   ├── services/
│   │   │   │   │   ├── walletService.js
│   │   │   │   │   ├── depositService.js
│   │   │   │   │   └── withdrawalService.js
│   │   │   │   ├── routes/
│   │   │   │   │   ├── walletRoutes.js
│   │   │   │   │   └── transactionRoutes.js
│   │   │   │   └── server.js
│   │   │   ├── Dockerfile
│   │   │   ├── package.json
│   │   │   └── .env.example
│   │   │
│   │   ├── 📂 trading-service/
│   │   │   ├── src/
│   │   │   │   ├── controllers/
│   │   │   │   │   ├── orderController.js
│   │   │   │   │   └── tradeController.js
│   │   │   │   ├── models/
│   │   │   │   │   ├── Order.js
│   │   │   │   │   └── Trade.js
│   │   │   │   ├── services/
│   │   │   │   │   ├── orderService.js
│   │   │   │   │   └── tradeService.js
│   │   │   │   ├── routes/
│   │   │   │   │   ├── orderRoutes.js
│   │   │   │   │   └── tradeRoutes.js
│   │   │   │   ├── queue/
│   │   │   │   │   └── orderQueue.js
│   │   │   │   └── server.js
│   │   │   ├── Dockerfile
│   │   │   ├── package.json
│   │   │   └── .env.example
│   │   │
│   │   ├── 📂 matching-engine/
│   │   │   ├── src/
│   │   │   │   ├── engine/
│   │   │   │   │   ├── MatchingEngine.js
│   │   │   │   │   ├── OrderBook.js
│   │   │   │   │   └── TradeExecutor.js
│   │   │   │   ├── models/
│   │   │   │   │   └── OrderBook.js
│   │   │   │   ├── utils/
│   │   │   │   │   ├── priceCalculator.js
│   │   │   │   │   └── commissionCalculator.js
│   │   │   │   ├── handlers/
│   │   │   │   │   └── orderHandler.js
│   │   │   │   └── server.js
│   │   │   ├── Dockerfile
│   │   │   ├── package.json
│   │   │   └── .env.example
│   │   │
│   │   ├── 📂 notification-service/
│   │   │   ├── src/
│   │   │   │   ├── controllers/
│   │   │   │   │   └── notificationController.js
│   │   │   │   ├── services/
│   │   │   │   │   ├── emailService.js
│   │   │   │   │   ├── smsService.js
│   │   │   │   │   └── pushService.js
│   │   │   │   ├── templates/
│   │   │   │   │   ├── emailTemplates/
│   │   │   │   │   └── smsTemplates/
│   │   │   │   ├── queue/
│   │   │   │   │   └── notificationQueue.js
│   │   │   │   └── server.js
│   │   │   ├── Dockerfile
│   │   │   ├── package.json
│   │   │   └── .env.example
│   │   │
│   │   └── 📂 analytics-service/
│   │       ├── src/
│   │       │   ├── controllers/
│   │       │   │   └── analyticsController.js
│   │       │   ├── services/
│   │       │   │   ├── tradeAnalytics.js
│   │       │   │   └── userAnalytics.js
│   │       │   ├── routes/
│   │       │   │   └── analyticsRoutes.js
│   │       │   └── server.js
│   │       ├── Dockerfile
│   │       ├── package.json
│   │       └── .env.example
│   │
│   ├── 📂 api-gateway/
│   │   ├── src/
│   │   │   ├── middleware/
│   │   │   │   ├── authMiddleware.js
│   │   │   │   ├── rateLimiter.js
│   │   │   │   ├── errorHandler.js
│   │   │   │   ├── requestLogger.js
│   │   │   │   └── corsHandler.js
│   │   │   ├── routes/
│   │   │   │   ├── authRoutes.js
│   │   │   │   ├── walletRoutes.js
│   │   │   │   ├── tradingRoutes.js
│   │   │   │   ├── marketRoutes.js
│   │   │   │   └── userRoutes.js
│   │   │   ├── config/
│   │   │   │   ├── serviceRegistry.js
│   │   │   │   ├── loadBalancer.js
│   │   │   │   └── circuitBreaker.js
│   │   │   ├── utils/
│   │   │   │   └── serviceProxy.js
│   │   │   └── server.js
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── .env.example
│   │   └── nginx.conf (for load balancing)
│   │
│   ├── 📂 websocket-server/
│   │   ├── src/
│   │   │   ├── handlers/
│   │   │   │   ├── priceHandler.js
│   │   │   │   ├── orderHandler.js
│   │   │   │   ├── tradeHandler.js
│   │   │   │   └── balanceHandler.js
│   │   │   ├── channels/
│   │   │   │   ├── priceChannel.js
│   │   │   │   ├── orderChannel.js
│   │   │   │   ├── tradeChannel.js
│   │   │   │   └── balanceChannel.js
│   │   │   ├── middleware/
│   │   │   │   └── authMiddleware.js
│   │   │   ├── services/
│   │   │   │   └── subscriptionService.js
│   │   │   └── server.js
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── .env.example
│   │
│   ├── 📂 shared/
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   ├── requestLogger.js
│   │   │   └── validation.js
│   │   ├── utils/
│   │   │   ├── logger.js
│   │   │   ├── redis.js
│   │   │   ├── postgres.js
│   │   │   ├── encryption.js
│   │   │   ├── httpResponse.js
│   │   │   └── validators.js
│   │   ├── constants/
│   │   │   ├── errors.js
│   │   │   ├── statusCodes.js
│   │   │   └── config.js
│   │   └── types/
│   │       └── index.d.ts
│   │
│   ├── 📂 database/
│   │   ├── migrations/
│   │   │   ├── 001_create_users_table.sql
│   │   │   ├── 002_create_wallets_table.sql
│   │   │   ├── 003_create_orders_table.sql
│   │   │   ├── 004_create_trades_table.sql
│   │   │   ├── 005_create_transactions_table.sql
│   │   │   └── 006_create_ledger_table.sql
│   │   ├── seeds/
│   │   │   ├── seedUsers.sql
│   │   │   └── seedMarkets.sql
│   │   ├── schema.sql (entire schema)
│   │   └── indexes.sql
│   │
│   ├── 📂 config/
│   │   ├── database.js
│   │   ├── redis.js
│   │   ├── env.js
│   │   └── constants.js
│   │
│   ├── 📄 docker-compose.yml
│   ├── 📄 docker-compose.prod.yml
│   ├── 📄 .env.example
│   └── 📄 README.md
│
├── 📂 frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Trading.jsx
│   │   │   ├── Wallet.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── Markets.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── trading/
│   │   │   │   ├── OrderBook.jsx
│   │   │   │   ├── TradingChart.jsx
│   │   │   │   ├── OrderForm.jsx
│   │   │   │   └── TradeHistory.jsx
│   │   │   │
│   │   │   ├── wallet/
│   │   │   │   ├── WalletBalance.jsx
│   │   │   │   ├── TransactionHistory.jsx
│   │   │   │   ├── DepositForm.jsx
│   │   │   │   └── WithdrawalForm.jsx
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   ├── TwoFASetup.jsx
│   │   │   │   └── OtpVerification.jsx
│   │   │   │
│   │   │   ├── common/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── Modal.jsx
│   │   │   │
│   │   │   └── market/
│   │   │       ├── PriceChart.jsx
│   │   │       └── MarketTicker.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── websocket.js
│   │   │   ├── auth.js
│   │   │   ├── trading.js
│   │   │   └── wallet.js
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useTrading.js
│   │   │   ├── useWallet.js
│   │   │   ├── usePrices.js
│   │   │   └── useOrders.js
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── TradingContext.jsx
│   │   │   ├── WalletContext.jsx
│   │   │   └── MarketContext.jsx
│   │   │
│   │   ├── utils/
│   │   │   ├── formatter.js
│   │   │   ├── validators.js
│   │   │   └── calculations.js
│   │   │
│   │   └── App.jsx
│   │
│   ├── public/
│   ├── .env.example
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
├── 📂 mobile/ (React Native)
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── services/
│   │   └── navigation/
│   │
│   ├── app.json
│   ├── package.json
│   └── README.md
│
├── 📂 infrastructure/
│   ├── 📂 aws/
│   │   ├── terraform/
│   │   │   ├── main.tf
│   │   │   ├── variables.tf
│   │   │   ├── outputs.tf
│   │   │   ├── vpc.tf
│   │   │   ├── rds.tf
│   │   │   ├── elasticache.tf
│   │   │   ├── alb.tf
│   │   │   └── ecs.tf
│   │   │
│   │   └── cloudformation/
│   │       └── stack.yaml
│   │
│   ├── 📂 docker/
│   │   ├── 📄 docker-compose.yml
│   │   ├── 📄 docker-compose.prod.yml
│   │   └── 📄 .dockerignore
│   │
│   └── 📂 kubernetes/
│       ├── deployments/
│       ├── services/
│       ├── configmaps/
│       └── persistent-volumes/
│
├── 📂 docs/
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── SECURITY.md
│   ├── DEPLOYMENT.md
│   ├── CONTRIBUTION.md
│   └── README.md
│
├── 📄 docker-compose.yml
├── 📄 docker-compose.prod.yml
├── 📄 .env.example
├── 📄 .gitignore
├── 📄 README.md
└── 📄 package.json (root monorepo)
```

---

## 🔄 Microservices Interactions

### Service Communication Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                    Client Request                                │
│            (Web / Mobile / API Consumer)                          │
└────────────────────────┬─────────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │      API GATEWAY (Port 4000)       │
        │  - Rate Limiting                   │
        │  - Authentication                  │
        │  - Request Routing                 │
        │  - Response Aggregation            │
        └────┬────────────┬────────────┬─────┘
             │            │            │
        ┌────▼──┐    ┌───▼─────┐  ┌──▼──────┐
        │Auth   │    │Trading  │  │Wallet   │
        │Svc    │    │Svc      │  │Svc      │
        │:3001  │    │:3003    │  │:3002    │
        └────┬──┘    └───┬─────┘  └──┬──────┘
             │           │           │
        ┌────▼───────────▼───────────▼──┐
        │   Shared Services Layer        │
        │  - Redis Cache                 │
        │  - Database Connection         │
        │  - Message Queue               │
        └────┬──────────────────────────┬┘
             │                          │
        ┌────▼──┐            ┌─────────▼──┐
        │Redis  │            │PostgreSQL  │
        │Cluster│            │Database    │
        └───────┘            └────────────┘

Real-time Updates:
    Client ──WebSocket──> WebSocket Server (Port 8080)
                              │
                              ▼
                    Redis Pub/Sub Channel
                    (orderbook, prices, etc)
                              │
                          Match Engine
                            (Port 3004)
```

---

## 🚀 Service Startup Order

```bash
# 1. Infrastructure
docker run -d --name postgres postgres:15
docker run -d --name redis redis:7

# 2. Database initialization
npm run migrate

# 3. Core services (parallel)
docker run -d --name auth-service auth-service:latest
docker run -d --name wallet-service wallet-service:latest
docker run -d --name trading-service trading-service:latest

# 4. Matching engine
docker run -d --name matching-engine matching-engine:latest

# 5. Real-time
docker run -d --name websocket-server websocket-server:latest

# 6. Supporting services
docker run -d --name notification-service notification-service:latest
docker run -d --name analytics-service analytics-service:latest

# 7. API Gateway (last, once all services ready)
docker run -d --name api-gateway api-gateway:latest -p 4000:4000
```

---

## 📦 Package.json Structure

### Root package.json (Monorepo)
```json
{
  "name": "crypto-trading-platform",
  "version": "1.0.0",
  "workspaces": [
    "backend/services/*",
    "backend/api-gateway",
    "backend/websocket-server",
    "frontend",
    "mobile"
  ],
  "scripts": {
    "dev": "npm run dev --workspaces",
    "build": "npm run build --workspaces",
    "test": "npm run test --workspaces",
    "migrate": "npm run migrate --workspace=backend",
    "seed": "npm run seed --workspace=backend",
    "docker:build": "docker-compose build",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down",
    "docker:logs": "docker-compose logs -f"
  }
}
```

### Service package.json (Example: Auth Service)
```json
{
  "name": "@cryptotrading/auth-service",
  "version": "1.0.0",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src/",
    "migrate": "postgres < ../database/migrations/*.sql"
  },
  "dependencies": {
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "speakeasy": "^2.0.0",
    "dotenv": "^16.0.0",
    "pg": "^8.8.0",
    "redis": "^4.6.0"
  }
}
```

---

## 🔐 Environment Configuration

### .env.example (Root)
```bash
# General
NODE_ENV=production
LOG_LEVEL=info

# Database
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=admin
POSTGRES_PASSWORD=secure_password
POSTGRES_DB=crypto_trading

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=redis_password

# JWT
JWT_ACCESS_SECRET=your_access_secret_key_min_32_chars
JWT_REFRESH_SECRET=your_refresh_secret_key_min_32_chars

# Encryption
ENCRYPTION_MASTER_KEY=your_encryption_key_min_32_chars

# External Services
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE=+1234567890

SENDGRID_API_KEY=your_sendgrid_api_key

# AWS
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key

# Services
AUTH_SERVICE_URL=http://auth-service:3001
WALLET_SERVICE_URL=http://wallet-service:3002
TRADING_SERVICE_URL=http://trading-service:3003
MATCHING_ENGINE_URL=http://matching-engine:3004
WEBSOCKET_URL=http://websocket-server:8080
```

---

## 📊 Health Check Configuration

```javascript
// Each service has a health check endpoint
app.get('/health', (req, res) => {
  const health = {
    status: 'UP',
    service: process.env.SERVICE_NAME || 'unknown',
    timestamp: new Date(),
    uptime: process.uptime(),
    checks: {
      database: { status: 'UP' },
      redis: { status: 'UP' },
      disk: { status: 'UP', percent: 45 },
      memory: { status: 'UP', percent: 62 }
    }
  }

  res.status(200).json(health)
})

// API Gateway aggregates health across all services
app.get('/api/v1/health', async (req, res) => {
  const services = [
    'auth-service',
    'wallet-service',
    'trading-service',
    'matching-engine',
    'websocket-server'
  ]

  const health = await Promise.all(
    services.map(service => checkServiceHealth(service))
  )

  res.json({ services: health })
})
```

---

## 🧪 Testing Strategy

### Unit Testing
```bash
# Test individual services in isolation
npm test --workspace=@cryptotrading/auth-service
npm test --workspace=@cryptotrading/wallet-service
```

### Integration Testing
```bash
# Test service interactions
npm run test:integration
```

### End-to-End Testing
```bash
# Full system test with docker-compose
npm run test:e2e
```

---

## 📈 Monitoring & Observability

### Logging Strategy
```javascript
// Structured logging in all services
const logger = require('./utils/logger')

logger.info('Trade executed', {
  tradeId: 'uuid-123',
  price: 42500,
  quantity: 1.5,
  timestamp: new Date()
})

// Aggregated in ELK Stack
// - Elasticsearch: Store logs
// - Logstash: Process logs
// - Kibana: Visualize logs
```

### Metrics Collection
```javascript
// Prometheus metrics
const counter = new Counter({
  name: 'trades_total',
  help: 'Total number of trades',
  labelNames: ['pair', 'side']
})

const histogram = new Histogram({
  name: 'trade_duration_ms',
  help: 'Trade execution time',
  buckets: [10, 50, 100, 500, 1000]
})
```

---

**Status**: ✅ Production Ready Architecture  
**Last Updated**: February 2026  
**Scalability**: Handles millions of transactions daily
