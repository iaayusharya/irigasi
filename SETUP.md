# Quick Setup Guide for Wheat Irrigation Manager

## Prerequisites
- Node.js (v14 or higher) - [Download here](https://nodejs.org/)
- MongoDB (local installation or MongoDB Atlas account)
- OpenWeatherMap API key (free tier available)

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/wheat-irrigation
JWT_SECRET=your-super-secret-jwt-key-here
OPENWEATHER_API_KEY=your-openweathermap-api-key-here
PORT=5000
```

### 3. Get OpenWeatherMap API Key
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to your `.env` file

### 4. Setup MongoDB
**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- Use `mongodb://localhost:27017/wheat-irrigation` in `.env`

**Option B: MongoDB Atlas (Recommended)**
- Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a free cluster
- Get connection string
- Replace `<password>` with your password in the connection string
- Use the connection string in `.env`

### 5. Start the Application
```bash
# Option 1: Start both frontend and backend
node start.js

# Option 2: Start separately
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
npm run dev-client
```

### 6. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## First Time Usage

1. **Register**: Create a new account
2. **Add Farm**: Register your wheat field
3. **View Dashboard**: See weather data and irrigation recommendations
4. **Monitor**: Track your irrigation schedule

## Troubleshooting

### Common Issues

**Port already in use**
```bash
# Kill processes using ports 3000 and 5000
npx kill-port 3000 5000
```

**MongoDB connection failed**
- Check if MongoDB is running
- Verify connection string in `.env`
- Ensure network access is allowed (for Atlas)

**Weather data not loading**
- Verify OpenWeatherMap API key
- Check API quota limits
- Ensure internet connection

**Frontend not loading**
- Check if webpack dev server is running
- Clear browser cache
- Check console for errors

### Getting Help
- Check the main README.md for detailed documentation
- Look at console logs for error messages
- Verify all environment variables are set correctly

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in `.env`
2. Use a production MongoDB instance
3. Use a reverse proxy (nginx)
4. Enable HTTPS
5. Set up monitoring and logging

## Features Overview

✅ **Completed Features:**
- User authentication (register/login)
- Farm management (add/edit farms)
- Real-time weather data integration
- AI-powered irrigation recommendations
- Modern, responsive UI
- Weather forecasting
- Irrigation analytics
- Smart alerts system

🎯 **Key Benefits for Indian Farmers:**
- Weather-based irrigation recommendations
- Support for different soil types
- Multiple irrigation system support
- Growth stage-specific advice
- Mobile-friendly interface
- Hindi/English ready (UI structure)

## Support
If you encounter any issues, please check the troubleshooting section above or create an issue in the repository.