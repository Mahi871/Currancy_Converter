# Complete API Endpoints & Implementation Guide

---

## 📋 Table of Contents

1. [Authentication Endpoints](#authentication-endpoints)
2. [Wallet Endpoints](#wallet-endpoints)
3. [Trading Endpoints](#trading-endpoints)
4. [Market Data Endpoints](#market-data-endpoints)
5. [User Profile Endpoints](#user-profile-endpoints)
6. [Implementation Examples](#implementation-examples)

---

## Authentication Endpoints

### Register User
```
POST /api/v1/auth/register

Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": "uuid-1234",
    "email": "user@example.com",
    "kycStatus": "NOT_STARTED",
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "expiresIn": 3600
  }
}

Error (400):
{
  "success": false,
  "error": "Email already registered",
  "code": "EMAIL_EXISTS"
}
```

### Login User
```
POST /api/v1/auth/login

Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response (200):
{
  "success": true,
  "data": {
    "userId": "uuid-1234",
    "email": "user@example.com",
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "expiresIn": 3600,
    "twoFaRequired": false
  }
}
```

### Setup 2FA
```
POST /api/v1/auth/2fa/setup
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "qrCode": "data:image/png;base64,iVBORw0KGgo...",
    "secret": "JBSWY3DPEBLW64TMMQ======",
    "backupCodes": ["ABC123", "DEF456", "GHI789", ...]
  }
}
```

### Verify 2FA
```
POST /api/v1/auth/2fa/verify

Request:
{
  "userId": "uuid-1234",
  "token": "123456"
}

Response (200):
{
  "success": true,
  "message": "2FA verified",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

### Refresh Token
```
POST /api/v1/auth/refresh-token

Request:
{
  "refreshToken": "eyJhbGc..."
}

Response (200):
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGc...",
    "expiresIn": 3600
  }
}
```

### Logout
```
POST /api/v1/auth/logout
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Wallet Endpoints

### Get All Wallets
```
GET /api/v1/wallets
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": [
    {
      "walletId": "uuid-5678",
      "symbol": "BTC",
      "balance": 1.5,
      "availableBalance": 1.3,
      "lockedBalance": 0.2,
      "address": "1A1z7agoat2LRGH3EtotNHF7P5rVbSmart",
      "walletType": "SPOT",
      "status": "ACTIVE"
    },
    {
      "walletId": "uuid-5679",
      "symbol": "USDT",
      "balance": 50000,
      "availableBalance": 48000,
      "lockedBalance": 2000,
      "address": "0x742d35Cc6634C0532925a3b844Bc9e7595f7bEb4",
      "walletType": "SPOT",
      "status": "ACTIVE"
    }
  ]
}
```

### Get Wallet by Symbol
```
GET /api/v1/wallets/{symbol}
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "walletId": "uuid-5678",
    "symbol": "BTC",
    "balance": 1.5,
    "availableBalance": 1.3,
    "lockedBalance": 0.2,
    "address": "1A1z7agoat2LRGH3EtotNHF7P5rVbSmart",
    "network": "MAINNET",
    "walletType": "SPOT"
  }
}
```

### Generate Deposit Address
```
POST /api/v1/wallets/{symbol}/address
Headers: Authorization: Bearer {accessToken}

Request:
{
  "network": "MAINNET"
}

Response (200):
{
  "success": true,
  "data": {
    "address": "1A1z7agoat2LRGH3EtotNHF7P5rVbSmart",
    "network": "MAINNET",
    "qrCode": "data:image/png;base64,iVBORw0KGgo..."
  }
}
```

### Request Withdrawal
```
POST /api/v1/wallets/{symbol}/withdrawal
Headers: Authorization: Bearer {accessToken}

Request:
{
  "amount": 1.5,
  "address": "1A1z7agoat2LRGH3EtotNHF7P5rVbSmart",
  "network": "MAINNET"
}

Response (200):
{
  "success": true,
  "data": {
    "withdrawalId": "uuid-7890",
    "status": "VERIFICATION_REQUIRED",
    "message": "Verification OTP sent to registered phone",
    "requiresOtp": true
  }
}

Response (requires address verification):
{
  "success": true,
  "data": {
    "withdrawalId": "uuid-7890",
    "status": "ADDRESS_VERIFICATION",
    "message": "New address requires 24-hour waiting period",
    "requiresWaiting": true,
    "availableAt": "2026-02-20T10:30:00Z"
  }
}
```

### Confirm Withdrawal
```
POST /api/v1/wallets/{symbol}/withdrawal/confirm
Headers: Authorization: Bearer {accessToken}

Request:
{
  "withdrawalId": "uuid-7890",
  "otp": "123456"
}

Response (200):
{
  "success": true,
  "message": "Withdrawal initiated",
  "data": {
    "transactionId": "uuid-9999",
    "status": "PENDING",
    "estimatedTime": "10-30 minutes",
    "amount": 1.5,
    "fee": 0.001,
    "network": "MAINNET"
  }
}
```

### Get Transaction History
```
GET /api/v1/wallets/transactions/history?symbol=BTC&limit=50&offset=0
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": "uuid-trans-1",
        "type": "DEPOSIT",
        "amount": 0.5,
        "fee": 0,
        "status": "CONFIRMED",
        "address": "1A1z7agoat2LRGH3EtotNHF7P5rVbSmart",
        "txHash": "0xabc123...",
        "createdAt": "2026-02-19T10:00:00Z",
        "confirmedAt": "2026-02-19T10:15:00Z"
      },
      {
        "id": "uuid-trans-2",
        "type": "WITHDRAWAL",
        "amount": 0.1,
        "fee": 0.001,
        "status": "COMPLETED",
        "address": "1A1z7agoat2LRGH3EtotNHF7P5rVbSmart",
        "txHash": "0xdef456...",
        "createdAt": "2026-02-18T15:30:00Z",
        "confirmedAt": "2026-02-18T15:45:00Z"
      }
    ],
    "total": 2,
    "hasMore": false
  }
}
```

---

## Trading Endpoints

### Create Order
```
POST /api/v1/trading/orders
Headers: Authorization: Bearer {accessToken}

Request (Market Order):
{
  "symbol": "BTC",
  "quoteAsset": "USDT",
  "side": "BUY",
  "orderType": "MARKET",
  "quantity": 1.5,
  "clientOrderId": "custom-order-123"
}

Request (Limit Order):
{
  "symbol": "BTC",
  "quoteAsset": "USDT",
  "side": "BUY",
  "orderType": "LIMIT",
  "quantity": 1.5,
  "price": 40000,
  "timeInForce": "GTC",
  "clientOrderId": "custom-order-123"
}

Response (201):
{
  "success": true,
  "data": {
    "orderId": "uuid-order-1",
    "clientOrderId": "custom-order-123",
    "symbol": "BTC/USDT",
    "side": "BUY",
    "orderType": "LIMIT",
    "quantity": 1.5,
    "price": 40000,
    "status": "PENDING",
    "fills": [],
    "createdAt": "2026-02-19T10:00:00Z"
  }
}
```

### Get Order Details
```
GET /api/v1/trading/orders/{orderId}
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "orderId": "uuid-order-1",
    "symbol": "BTC/USDT",
    "side": "BUY",
    "orderType": "LIMIT",
    "quantity": 1.5,
    "filledQuantity": 0.5,
    "price": 40000,
    "averageFillPrice": 39999,
    "status": "PARTIALLY_FILLED",
    "commission": 0.08,
    "commissionAsset": "USDT",
    "fills": [
      {
        "tradeId": "uuid-trade-1",
        "quantity": 0.5,
        "price": 39999,
        "commission": 0.08,
        "timestamp": "2026-02-19T10:05:00Z"
      }
    ],
    "createdAt": "2026-02-19T10:00:00Z",
    "updatedAt": "2026-02-19T10:05:00Z"
  }
}
```

### Get All Orders
```
GET /api/v1/trading/orders?symbol=BTC&status=PARTIALLY_FILLED&limit=50
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "orders": [
      {
        "orderId": "uuid-order-1",
        "symbol": "BTC/USDT",
        "side": "BUY",
        "orderType": "LIMIT",
        "status": "PARTIALLY_FILLED",
        ...
      }
    ],
    "total": 1,
    "page": 1,
    "pageSize": 50
  }
}
```

### Cancel Order
```
DELETE /api/v1/trading/orders/{orderId}
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "message": "Order cancelled",
  "data": {
    "orderId": "uuid-order-1",
    "status": "CANCELLED",
    "cancelledQuantity": 1.0,
    "filledQuantity": 0.5
  }
}
```

### Get Recent Trades
```
GET /api/v1/trading/trades?symbol=BTC&limit=50
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "trades": [
      {
        "tradeId": "uuid-trade-1",
        "orderId": "uuid-order-1",
        "symbol": "BTC/USDT",
        "side": "BUY",
        "quantity": 0.5,
        "price": 39999,
        "total": 19999.5,
        "commission": 0.08,
        "commissionAsset": "USDT",
        "timestamp": "2026-02-19T10:05:00Z"
      }
    ],
    "total": 1
  }
}
```

### Get Order Book
```
GET /api/v1/trading/orderbook/BTC-USDT?depth=20
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "symbol": "BTC/USDT",
    "bids": [
      ["42500", "5.5"],    // [price, quantity]
      ["42499", "10.2"],
      ["42498", "3.8"]
    ],
    "asks": [
      ["42501", "8.3"],
      ["42502", "12.1"],
      ["42503", "6.5"]
    ],
    "timestamp": "2026-02-19T10:10:30Z"
  }
}
```

### Get 24h Stats
```
GET /api/v1/trading/24h-stats/BTC-USDT

Response (200):
{
  "success": true,
  "data": {
    "symbol": "BTC/USDT",
    "lastPrice": 42500,
    "highPrice": 43500,
    "lowPrice": 41000,
    "volume": 15000, // BTC
    "quoteVolume": 630000000, // USDT
    "priceChange": 1200,
    "priceChangePercent": 2.91,
    "openPrice": 41300,
    "bidPrice": "42499",
    "askPrice": "42501"
  }
}
```

---

## Market Data Endpoints

### Get Market Prices
```
GET /api/v1/market/prices?symbols=BTC,ETH,SOL

Response (200):
{
  "success": true,
  "data": [
    {
      "symbol": "BTC",
      "price": 42500,
      "priceChange": 1200,
      "priceChangePercent": 2.91,
      "timestamp": "2026-02-19T10:10:30Z"
    },
    {
      "symbol": "ETH",
      "price": 2250,
      "priceChange": -50,
      "priceChangePercent": -2.17,
      "timestamp": "2026-02-19T10:10:30Z"
    }
  ]
}
```

### Get OHLCV Data (Klines)
```
GET /api/v1/market/klines/BTC-USDT?interval=1h&limit=24

Response (200):
{
  "success": true,
  "data": [
    [
      1645168800000,    // Open time
      "42000",          // Open
      "42500",          // High
      "41800",          // Low
      "42300",          // Close
      "100.5",          // Volume
      1645172400000,    // Close time
      "4300000",        // Quote asset volume
      24,               // Number of trades
      "50.2",           // Taker buy base volume
      "2150000",        // Taker buy quote volume
      "0"               // Ignore
    ]
  ]
}
```

### Get Trending Assets
```
GET /api/v1/market/trending?limit=10

Response (200):
{
  "success": true,
  "data": [
    {
      "symbol": "PEPE",
      "price": 0.00000145,
      "priceChangePercent": 45.23,
      "volume": 1500000000
    },
    {
      "symbol": "MEME",
      "price": 0.000089,
      "priceChangePercent": 32.15,
      "volume": 850000000
    }
  ]
}
```

---

## User Profile Endpoints

### Get Profile
```
GET /api/v1/user/profile
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "userId": "uuid-1234",
    "email": "user@example.com",
    "phone": "+1234567890",
    "fullName": "John Doe",
    "dateOfBirth": "1990-05-15",
    "kycStatus": "VERIFIED",
    "twoFaEnabled": true,
    "createdAt": "2026-01-15T10:00:00Z",
    "lastLogin": "2026-02-19T09:30:00Z"
  }
}
```

### Update Profile
```
PUT /api/v1/user/profile
Headers: Authorization: Bearer {accessToken}

Request:
{
  "fullName": "John Doe",
  "dateOfBirth": "1990-05-15",
  "phone": "+1234567890"
}

Response (200):
{
  "success": true,
  "message": "Profile updated",
  "data": { ... }
}
```

### Change Password
```
POST /api/v1/user/password/change
Headers: Authorization: Bearer {accessToken}

Request:
{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}

Response (200):
{
  "success": true,
  "message": "Password changed successfully"
}
```

### Get KYC Status
```
GET /api/v1/user/kyc/status
Headers: Authorization: Bearer {accessToken}

Response (200):
{
  "success": true,
  "data": {
    "status": "VERIFIED",
    "verifiedAt": "2026-02-10T14:30:00Z",
    "limits": {
      "dailyWithdrawal": 500000,
      "monthlyWithdrawal": 5000000
    }
  }
}
```

---

## Implementation Examples

### JavaScript/Node.js
```javascript
// Using axios
const axios = require('axios')

const apiClient = axios.create({
  baseURL: 'https://api.cryptotrading.com/api/v1',
  timeout: 30000
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === 401) {
      const refreshToken = localStorage.getItem('refreshToken')
      const { data } = await axios.post('/api/v1/auth/refresh-token', {
        refreshToken
      })
      localStorage.setItem('accessToken', data.data.accessToken)
      // Retry request
      return apiClient(error.config)
    }
    return Promise.reject(error)
  }
)

// Usage
async function placeOrder() {
  try {
    const response = await apiClient.post('/trading/orders', {
      symbol: 'BTC',
      quoteAsset: 'USDT',
      side: 'BUY',
      orderType: 'LIMIT',
      quantity: 1.5,
      price: 40000
    })
    console.log('Order created:', response.data)
  } catch (error) {
    console.error('Error:', error.response.data)
  }
}
```

### React Hooks
```javascript
// Custom hook for trading API
import { useCallback, useState } from 'react'

export function useTrading() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const placeOrder = useCallback(async (orderData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.post('/trading/orders', orderData)
      return response.data.data
    } catch (err) {
      setError(err.response?.data?.error || 'Error placing order')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const cancelOrder = useCallback(async (orderId) => {
    setLoading(true)
    try {
      const response = await apiClient.delete(`/trading/orders/${orderId}`)
      return response.data.data
    } catch (err) {
      setError(err.response?.data?.error || 'Error cancelling order')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    placeOrder,
    cancelOrder,
    loading,
    error
  }
}

// Usage in component
function TradingForm() {
  const { placeOrder, loading, error } = useTrading()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await placeOrder({
        symbol: 'BTC',
        quoteAsset: 'USDT',
        side: 'BUY',
        orderType: 'LIMIT',
        quantity: 1.5,
        price: 40000
      })
      // Success
    } catch (err) {
      // Error already set
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      <button disabled={loading}>
        {loading ? 'Placing...' : 'Place Order'}
      </button>
    </form>
  )
}
```

---

**API Version**: 1.0  
**Status**: ✅ Production Ready  
**Authentication**: Required for all endpoints except market data  
**Rate Limits**: 1000 req/hour per user
