const express = require('express');
const IrrigationSchedule = require('../models/IrrigationSchedule');
const IrrigationAI = require('../services/irrigationAI');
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

// Get irrigation recommendations for a farm
router.get('/recommendations/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    
    // Get farm details
    const Farm = require('../models/Farm');
    const farm = await Farm.findById(farmId);
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    // Get current weather data
    const weatherData = await WeatherService.getWeatherData(farm.location);
    
    // Generate AI recommendation
    const recommendation = await IrrigationAI.generateRecommendation(farm, weatherData);
    
    // Update or create irrigation schedule
    const schedule = await IrrigationSchedule.findOneAndUpdate(
      { farmId },
      {
        currentRecommendation: recommendation,
        lastUpdated: new Date()
      },
      { upsert: true, new: true }
    );
    
    res.json({
      farm: farm,
      weather: weatherData,
      recommendation: recommendation,
      schedule: schedule
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get irrigation schedule for a farm
router.get('/schedule/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    
    const schedule = await IrrigationSchedule.findOne({ farmId });
    
    if (!schedule) {
      return res.status(404).json({ message: 'No irrigation schedule found' });
    }
    
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Record irrigation activity
router.post('/record/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    const irrigationData = req.body;
    
    const schedule = await IrrigationSchedule.findOne({ farmId });
    
    if (!schedule) {
      return res.status(404).json({ message: 'No irrigation schedule found' });
    }
    
    // Add to irrigation history
    schedule.irrigationHistory.push({
      ...irrigationData,
      date: new Date()
    });
    
    await schedule.save();
    
    res.json({ message: 'Irrigation recorded successfully', schedule });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get irrigation alerts
router.get('/alerts/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    
    const schedule = await IrrigationSchedule.findOne({ farmId });
    
    if (!schedule) {
      return res.status(404).json({ message: 'No irrigation schedule found' });
    }
    
    const activeAlerts = schedule.alerts.filter(alert => !alert.acknowledged);
    
    res.json(activeAlerts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Acknowledge alert
router.put('/alerts/:farmId/:alertId', authenticateToken, async (req, res) => {
  try {
    const { farmId, alertId } = req.params;
    
    const schedule = await IrrigationSchedule.findOne({ farmId });
    
    if (!schedule) {
      return res.status(404).json({ message: 'No irrigation schedule found' });
    }
    
    const alert = schedule.alerts.id(alertId);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }
    
    alert.acknowledged = true;
    await schedule.save();
    
    res.json({ message: 'Alert acknowledged successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get irrigation analytics
router.get('/analytics/:farmId', authenticateToken, async (req, res) => {
  try {
    const { farmId } = req.params;
    const { period = 30 } = req.query;
    
    const schedule = await IrrigationSchedule.findOne({ farmId });
    
    if (!schedule) {
      return res.status(404).json({ message: 'No irrigation schedule found' });
    }
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));
    
    const recentHistory = schedule.irrigationHistory.filter(
      record => record.date >= startDate
    );
    
    // Calculate analytics
    const totalIrrigation = recentHistory.reduce((sum, record) => sum + record.amount, 0);
    const averageIrrigation = totalIrrigation / recentHistory.length || 0;
    const irrigationFrequency = recentHistory.length;
    
    const effectivenessCounts = recentHistory.reduce((counts, record) => {
      counts[record.effectiveness] = (counts[record.effectiveness] || 0) + 1;
      return counts;
    }, {});
    
    res.json({
      period: parseInt(period),
      totalIrrigation,
      averageIrrigation,
      irrigationFrequency,
      effectivenessDistribution: effectivenessCounts,
      recentHistory: recentHistory.slice(-10) // Last 10 records
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
