# Currency Converter Backend API

A fully functional Node.js/Express backend API for a currency converter and cryptocurrency tracking application.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Copy the example env file
cp .env.example .env

# Update .env with your configuration (optional - defaults work for development)
```

4. Start the server:
```bash
npm start
```

Or with auto-reload (nodemon):
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## 📋 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Health Check
```
GET /health
```
Returns: `{status: "success", message: "Server is running"}`

---

## 💱 Currency Conversion Endpoints

### 1. Get Exchange Rates
```
GET /currency/rates?from=USD&to=EUR,GBP,INR
```

**Query Parameters:**
- `from` (required): Base currency code
- `to` (required): Target currencies (comma-separated)

**Response:**
```json
{
  "status": "success",
  "data": {
    "from": "USD",
    "rates": {
      "EUR": 0.92,
      "GBP": 0.79,
      "INR": 83.12
    }
  }
}
```

### 2. Get All Available Currencies
```
GET /currency/all
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "currencies": {
      "USD": "US Dollar",
      "EUR": "Euro",
      "GBP": "British Pound",
      ...
    }
  }
}
```

### 3. Convert Currency
```
POST /currency/convert
Content-Type: application/json

{
  "from": "USD",
  "to": "EUR",
  "amount": 100
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "from": "USD",
    "to": "EUR",
    "amount": 100,
    "convertedAmount": 92.00,
    "rate": 0.92,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

### 4. Clear Currency Cache (Admin)
```
POST /currency/clear-cache
```

---

## 🪙 Cryptocurrency Endpoints

### 1. Get Top Cryptocurrencies by Market Cap
```
GET /crypto/market?per_page=50&page=1
```

**Query Parameters:**
- `per_page` (optional, default: 50): Results per page
- `page` (optional, default: 1): Page number

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": "bitcoin",
      "name": "Bitcoin",
      "symbol": "BTC",
      "image": "https://...",
      "price": 42500,
      "market_cap": 832000000000,
      "24h_volume": 28000000000,
      "price_change_24h": 2.5,
      "market_cap_rank": 1,
      "ath": 69000,
      "atl": 100
    },
    ...
  ]
}
```

### 2. Get Cryptocurrency Details
```
GET /crypto/:id
```

**Example:** `GET /crypto/bitcoin`

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "bitcoin",
    "name": "Bitcoin",
    "symbol": "BTC",
    "description": "Bitcoin is the world's first...",
    "price": 42500,
    "market_cap": 832000000000,
    "total_supply": 21000000,
    "circulating_supply": 21000000,
    "ath": 69000,
    "atl": 100,
    "website": "https://bitcoin.org"
  }
}
```

### 3. Get Cryptocurrency Price Chart
```
GET /crypto/:id/chart?days=30
```

**Parameters:**
- `id` (required): Cryptocurrency ID
- `days` (optional, default: 30): Number of days (7, 30, 90, 365, max)

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "date": "2024-01-01",
      "timestamp": 1704067200000,
      "price": 41500
    },
    {
      "date": "2024-01-02",
      "timestamp": 1704153600000,
      "price": 41800
    },
    ...
  ]
}
```

### 4. Search Cryptocurrencies
```
GET /crypto/search/results?query=bitcoin
```

**Query Parameters:**
- `query` (required): Search term

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": "bitcoin",
      "name": "Bitcoin",
      "symbol": "BTC",
      "image": "https://...",
      "market_cap_rank": 1
    },
    ...
  ]
}
```

### 5. Clear Crypto Cache (Admin)
```
POST /crypto/clear-cache
```

---

## 👤 User Authentication Endpoints

### 1. Register New User
```
POST /users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Validations:**
- Email must be valid
- Password minimum 6 characters

**Response:**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### 2. Login User
```
POST /users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### 3. Get User Profile (Protected)
```
GET /users/profile
Authorization: Bearer <token>
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "user_123",
    "email": "user@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### 4. Verify Token (Protected)
```
POST /users/verify-token
Authorization: Bearer <token>
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "userId": "user_123",
    "valid": true
  }
}
```

---

## ⭐ Favorites Endpoints (Protected)

All favorites endpoints require authentication. Include token in header:
```
Authorization: Bearer <token>
```

### 1. Add to Favorites
```
POST /favorites/add
Content-Type: application/json

{
  "cryptoId": "bitcoin",
  "name": "Bitcoin",
  "symbol": "BTC"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Added to favorites",
  "data": [
    {
      "id": "bitcoin",
      "name": "Bitcoin",
      "symbol": "BTC",
      "addedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### 2. Get Favorites
```
GET /favorites
```

### 3. Remove from Favorites
```
DELETE /favorites/:cryptoId
```

**Example:** `DELETE /favorites/bitcoin`

### 4. Clear All Favorites
```
POST /favorites/clear
```

---

## 🚨 Alerts Endpoints (Protected)

All alerts endpoints require authentication.

### 1. Create Alert
```
POST /alerts/create
Content-Type: application/json

{
  "cryptoId": "bitcoin",
  "name": "Bitcoin",
  "symbol": "BTC",
  "type": "above",
  "targetPrice": 50000
}
```

**Alert Types:**
- `above`: Notify when price goes above target
- `below`: Notify when price goes below target
- `change`: Notify on percentage change

**For percentage change alerts:**
```json
{
  "cryptoId": "bitcoin",
  "name": "Bitcoin",
  "symbol": "BTC",
  "type": "change",
  "changePercent": 5
}
```

### 2. Get Alerts
```
GET /alerts
GET /alerts?active=true
```

**Query Parameters:**
- `active` (optional): Filter only active alerts (true/false)

### 3. Update Alert
```
PUT /alerts/:alertId
Content-Type: application/json

{
  "type": "below",
  "targetPrice": 35000,
  "isActive": true
}
```

### 4. Delete Alert
```
DELETE /alerts/:alertId
```

### 5. Trigger Alert (Mark as triggered)
```
POST /alerts/trigger/:alertId
```

### 6. Clear All Alerts
```
DELETE /alerts/clear
```

---

## 🔐 Security Features

- ✅ **JWT Authentication**: 7-day token expiry
- ✅ **Password Hashing**: bcryptjs with 10 salt rounds
- ✅ **CORS**: Enabled for frontend dev ports (5173-5178)
- ✅ **Rate Limiting**: 1000 requests per 15 minutes per IP
- ✅ **Security Headers**: Helmet.js middleware
- ✅ **Email Validation**: Using validator.js
- ✅ **Token Verification Middleware**: For protected routes

---

## ⚡ Performance Features

- ✅ **Response Caching**: 10 min for currencies, 5 min for crypto
- ✅ **Pagination**: Cryptocurrency market data paginated
- ✅ **Optimized API Calls**: Reduced external API calls via caching
- ✅ **Error Handling**: Comprehensive error responses

---

## 📁 Project Structure

```
backend/
├── server.js              # Main Express server
├── package.json           # Dependencies
├── .env                   # Environment variables (development)
├── .env.example           # Environment template
├── README.md              # This file
└── routes/
    ├── currencyRoutes.js  # Currency endpoints
    ├── cryptoRoutes.js    # Cryptocurrency endpoints
    ├── userRoutes.js      # User authentication
    ├── favoriteRoutes.js  # Favorites management
    └── alertRoutes.js     # Alerts management
```

---

## 🛠️ Available Scripts

```bash
# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Install dependencies
npm install
```

---

## 🔄 Integration with Frontend

The frontend React app can call these APIs:

```javascript
// Example: Get exchange rates
const response = await fetch('http://localhost:5000/api/v1/currency/rates?from=USD&to=EUR')
const data = await response.json()

// Example: Login user
const response = await fetch('http://localhost:5000/api/v1/users/login', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({email: 'user@example.com', password: 'password'})
})
const {data} = await response.json()
localStorage.setItem('token', data.token) // Save token

// Example: Protected request (with token)
const response = await fetch('http://localhost:5000/api/v1/users/profile', {
  headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}
})
```

---

## 🚀 Next Steps

1. **MongoDB Integration** (Optional but recommended)
   - Replace in-memory storage with MongoDB
   - Create Mongoose schemas
   - Update routes to use database queries

2. **Email Notifications**
   - Set up email service for alert notifications
   - Send emails when alerts trigger

3. **Testing**
   - Write unit tests (Jest)
   - Write integration tests
   - Test all endpoints

4. **Deployment**
   - Deploy to Heroku, Railway, Vercel, or AWS
   - Set up environment variables on host
   - Configure production JWT secrets

---

## 📞 Support

For issues or questions about this API, check the endpoint documentation above or refer to the individual route files.

---

**Created**: January 2024
**Status**: ✅ Fully Working Backend
