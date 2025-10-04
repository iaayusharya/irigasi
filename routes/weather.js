const express = require('express');
const WeatherData = require('../models/WeatherData');
const WeatherService = require('../services/weatherService');
const router = express.Router();

// Middleware to authenticate token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }
  
  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.userId = user.userId;
    next();
  });
}

// Get current weather for a farm
router.get('/farm/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    
    // Get latest weather data
    let weatherData = await WeatherData.findOne({ farmId })
      .sort({ timestamp: -1 });
    
    // If no data or data is older than 1 hour, fetch fresh data
    if (!weatherData || (new Date() - weatherData.timestamp) > 3600000) {
      const Farm = require('../models/Farm');
      const farm = await Farm.findById(farmId);
      
      if (!farm) {
        return res.status(404).json({ message: 'Farm not found' });
      }
      
      const freshWeatherData = await WeatherService.getWeatherData(farm.location);
      weatherData = await WeatherData.create({
        farmId,
        ...freshWeatherData,
        timestamp: new Date()
      });
    }
    
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get weather forecast for a farm
router.get('/forecast/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    const { days = 7 } = req.query;
    
    const Farm = require('../models/Farm');
    const farm = await Farm.findById(farmId);
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    const forecast = await WeatherService.getWeatherForecast(farm.location, days);
    res.json(forecast);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get historical weather data
router.get('/history/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const historicalData = await WeatherData.find({
      farmId,
      timestamp: { $gte: startDate }
    }).sort({ timestamp: 1 });
    
    res.json(historicalData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search weather by location
router.get('/search', async (req, res) => {
  try {
    const { lat, lon, city } = req.query;
    
    if (!lat || !lon) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }
    
    const location = { latitude: parseFloat(lat), longitude: parseFloat(lon) };
    const weatherData = await WeatherService.getWeatherData(location);
    
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
