# JWT Authentication Setup Guide

## 🔐 JWT Secret Configuration

### Step 1: Create Environment File

Create a `.env` file in your project root with the following content:

```env
MONGODB_URI=mongodb://localhost:27017/wheat-irrigation
JWT_SECRET=1b66a4f22d495cba5e332808ce5c12348d71a8ba7957382dec13caf217248f02d50334068ff8f1c7b829747af1befe714cf20bb6cb8d0c180c64a3dd744be91f
OPENWEATHER_API_KEY=your-openweathermap-api-key-here
PORT=5000
NODE_ENV=development
```

### Step 2: Alternative JWT Secrets

You can use any of these generated secrets:

**Option 1 (Recommended):**
```
JWT_SECRET=1b66a4f22d495cba5e332808ce5c12348d71a8ba7957382dec13caf217248f02d50334068ff8f1c7b829747af1befe714cf20bb6cb8d0c180c64a3dd744be91f
```

**Option 2:**
```
JWT_SECRET=8531b315ab28aee307f1607dafd84ab9fafad6b143236e416ac8519168afa33380510f5e70940ccd1c8325e84247325768f3f89a88fbfbb996cf522a0aec75e8
```

**Option 3:**
```
JWT_SECRET=984420946a27aab961f63a5b185692d2e285d4994f80abe8bdf7cb56319a5fc9eb63a765c1a173b2aa4e6752b6b0dd83a3bbc0c5a813858b0295de0c73900777
```

**Base64 Option:**
```
JWT_SECRET=fFNw3CtfiB+clDTt+Ypmz0jXoFd5iB+gryQcgJ0f6Hj4vWnp+/kzFEfXrPMYDqyg
```

## 🛠️ JWT Features Implemented

### 1. JWT Utility Class (`utils/jwt.js`)
- **generateToken()**: Creates JWT tokens with configurable expiration
- **verifyToken()**: Validates JWT tokens
- **decodeToken()**: Decodes tokens without verification (for debugging)
- **generateRefreshToken()**: Creates long-lived refresh tokens
- **extractTokenFromHeader()**: Extracts Bearer tokens from Authorization headers

### 2. Authentication Middleware
- **authenticateToken**: Required authentication middleware
- **optionalAuth**: Optional authentication middleware (doesn't fail if no token)

### 3. Updated Auth Routes (`routes/auth.js`)
- Uses the new JWT utility class
- Improved error handling
- Better token management

## 🔧 Usage Examples

### Frontend Token Usage

```javascript
// Store token after login
localStorage.setItem('token', response.data.token);

// Include token in API requests
const token = localStorage.getItem('token');
fetch('/api/farms', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

### Backend Route Protection

```javascript
const { authenticateToken } = require('../utils/jwt');

// Protect a route
router.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: 'This is protected data', userId: req.userId });
});

// Optional authentication
router.get('/public', optionalAuth, (req, res) => {
  if (req.userId) {
    res.json({ message: 'Welcome back!', userId: req.userId });
  } else {
    res.json({ message: 'Welcome, guest!' });
  }
});
```

## 🚀 Testing JWT Authentication

### 1. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "1234567890",
    "location": {
      "state": "Punjab",
      "district": "Amritsar",
      "village": "Test Village"
    }
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Access Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## 🔒 Security Best Practices

1. **Never commit `.env` files** to version control
2. **Use different secrets** for development and production
3. **Rotate secrets** periodically in production
4. **Set appropriate expiration times** for tokens
5. **Use HTTPS** in production
6. **Validate tokens** on every protected request

## 🐛 Troubleshooting

### Common Issues

**"JWT_SECRET not defined"**
- Ensure `.env` file exists in project root
- Check that `dotenv` is loaded in your main server file
- Verify the JWT_SECRET is properly set

**"Invalid token" errors**
- Check token format: `Bearer <token>`
- Verify token hasn't expired
- Ensure JWT_SECRET matches between token creation and verification

**"Access token required"**
- Include Authorization header: `Authorization: Bearer <token>`
- Check token is being sent correctly from frontend

## 📝 Environment Variables Reference

```env
# Database
MONGODB_URI=mongodb://localhost:27017/wheat-irrigation

# JWT Configuration
JWT_SECRET=your-secure-jwt-secret-here

# External APIs
OPENWEATHER_API_KEY=your-openweathermap-api-key

# Server Configuration
PORT=5000
NODE_ENV=development
```

## 🎯 Next Steps

1. Create your `.env` file with the JWT_SECRET
2. Test the authentication endpoints
3. Implement frontend token storage
4. Add token refresh functionality if needed
5. Set up production environment variables

Your JWT authentication system is now ready to use! 🚀
