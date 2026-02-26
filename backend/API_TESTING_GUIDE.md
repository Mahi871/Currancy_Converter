# API Testing Guide

Quick reference for testing backend APIs with curl or Postman.

## Setup

Before testing, ensure:
1. Backend server is running on `http://localhost:5000`
2. Replace `<token>` with actual JWT token from /users/login response

---

## Currency Endpoints

### Get Exchange Rates
```bash
curl -X GET "http://localhost:5000/api/v1/currency/rates?from=USD&to=EUR,GBP,INR"
```

### Get All Currencies
```bash
curl -X GET "http://localhost:5000/api/v1/currency/all"
```

### Convert Currency
```bash
curl -X POST "http://localhost:5000/api/v1/currency/convert" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "USD",
    "to": "EUR",
    "amount": 100
  }'
```

### Clear Cache
```bash
curl -X POST "http://localhost:5000/api/v1/currency/clear-cache"
```

---

## Cryptocurrency Endpoints

### Get Top Cryptos
```bash
curl -X GET "http://localhost:5000/api/v1/crypto/market?per_page=10&page=1"
```

### Get Crypto Details
```bash
curl -X GET "http://localhost:5000/api/v1/crypto/bitcoin"
```

### Get Crypto Chart (30 days)
```bash
curl -X GET "http://localhost:5000/api/v1/crypto/bitcoin/chart?days=30"
```

### Search Cryptos
```bash
curl -X GET "http://localhost:5000/api/v1/crypto/search/results?query=bitcoin"
```

### Clear Crypto Cache
```bash
curl -X POST "http://localhost:5000/api/v1/crypto/clear-cache"
```

---

## User Authentication Endpoints

### Register New User
```bash
curl -X POST "http://localhost:5000/api/v1/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST "http://localhost:5000/api/v1/users/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "password123"
  }'
```

Save the returned `token` for protected requests.

### Get User Profile (Protected)
```bash
curl -X GET "http://localhost:5000/api/v1/users/profile" \
  -H "Authorization: Bearer <token>"
```

### Verify Token (Protected)
```bash
curl -X POST "http://localhost:5000/api/v1/users/verify-token" \
  -H "Authorization: Bearer <token>"
```

---

## Favorites Endpoints (Protected)

### Add to Favorites
```bash
curl -X POST "http://localhost:5000/api/v1/favorites/add" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "cryptoId": "bitcoin",
    "name": "Bitcoin",
    "symbol": "BTC"
  }'
```

### Get Favorites
```bash
curl -X GET "http://localhost:5000/api/v1/favorites" \
  -H "Authorization: Bearer <token>"
```

### Remove from Favorites
```bash
curl -X DELETE "http://localhost:5000/api/v1/favorites/bitcoin" \
  -H "Authorization: Bearer <token>"
```

### Clear All Favorites
```bash
curl -X POST "http://localhost:5000/api/v1/favorites/clear" \
  -H "Authorization: Bearer <token>"
```

---

## Alerts Endpoints (Protected)

### Create Price Alert
```bash
curl -X POST "http://localhost:5000/api/v1/alerts/create" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "cryptoId": "bitcoin",
    "name": "Bitcoin",
    "symbol": "BTC",
    "type": "above",
    "targetPrice": 50000
  }'
```

### Create Percentage Change Alert
```bash
curl -X POST "http://localhost:5000/api/v1/alerts/create" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "cryptoId": "bitcoin",
    "name": "Bitcoin",
    "symbol": "BTC",
    "type": "change",
    "changePercent": 5
  }'
```

### Get Alerts
```bash
curl -X GET "http://localhost:5000/api/v1/alerts" \
  -H "Authorization: Bearer <token>"
```

### Get Active Alerts Only
```bash
curl -X GET "http://localhost:5000/api/v1/alerts?active=true" \
  -H "Authorization: Bearer <token>"
```

### Update Alert
```bash
curl -X PUT "http://localhost:5000/api/v1/alerts/<alertId>" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "below",
    "targetPrice": 35000,
    "isActive": true
  }'
```

### Delete Alert
```bash
curl -X DELETE "http://localhost:5000/api/v1/alerts/<alertId>" \
  -H "Authorization: Bearer <token>"
```

### Trigger Alert
```bash
curl -X POST "http://localhost:5000/api/v1/alerts/trigger/<alertId>" \
  -H "Authorization: Bearer <token>"
```

### Clear All Alerts
```bash
curl -X DELETE "http://localhost:5000/api/v1/alerts/clear" \
  -H "Authorization: Bearer <token>"
```

---

## Testing Workflow Example

1. **Register & Login**
```bash
# Register
curl -X POST "http://localhost:5000/api/v1/users/register" \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "password": "test123"}'

# Login (copy the token from response)
curl -X POST "http://localhost:5000/api/v1/users/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "password": "test123"}'
```

2. **Test Public APIs**
```bash
# Get top cryptos
curl -X GET "http://localhost:5000/api/v1/crypto/market?per_page=5"

# Search crypto
curl -X GET "http://localhost:5000/api/v1/crypto/search/results?query=ethereum"
```

3. **Test Protected APIs** (use the token)
```bash
# Add favorite
curl -X POST "http://localhost:5000/api/v1/favorites/add" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"cryptoId": "ethereum", "name": "Ethereum", "symbol": "ETH"}'

# Create alert
curl -X POST "http://localhost:5000/api/v1/alerts/create" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"cryptoId": "ethereum", "name": "Ethereum", "symbol": "ETH", "type": "above", "targetPrice": 3000}'
```

---

## Postman Collection

Import this into Postman as raw JSON:

```json
{
  "info": {
    "name": "Currency Converter API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Currency",
      "item": [
        {"name": "Get Rates", "request": {"method": "GET", "url": "{{baseUrl}}/currency/rates?from=USD&to=EUR,GBP"}},
        {"name": "Convert", "request": {"method": "POST", "url": "{{baseUrl}}/currency/convert", "body": {"mode": "raw", "raw": "{\"from\":\"USD\",\"to\":\"EUR\",\"amount\":100}"}}}
      ]
    },
    {
      "name": "Crypto",
      "item": [
        {"name": "Market", "request": {"method": "GET", "url": "{{baseUrl}}/crypto/market"}},
        {"name": "Search", "request": {"method": "GET", "url": "{{baseUrl}}/crypto/search/results?query=bitcoin"}}
      ]
    },
    {
      "name": "Users",
      "item": [
        {"name": "Register", "request": {"method": "POST", "url": "{{baseUrl}}/users/register"}},
        {"name": "Login", "request": {"method": "POST", "url": "{{baseUrl}}/users/login"}}
      ]
    }
  ],
  "variable": [
    {"key": "baseUrl", "value": "http://localhost:5000/api/v1"}
  ]
}
```

---

## Common Issues

**CORS Error**: Make sure backend CORS is configured for your frontend port
**401 Unauthorized**: Token missing or expired - login again
**404 Not Found**: Check endpoint URL spelling and method (GET/POST/etc)
**500 Error**: Check server console for detailed error message

---

**Happy Testing! 🚀**
