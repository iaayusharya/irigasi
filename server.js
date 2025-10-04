const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cron = require('node-cron');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/wheat-irrigation', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Models
const User = require('./models/User');
const Farm = require('./models/Farm');
const IrrigationSchedule = require('./models/IrrigationSchedule');
const WeatherData = require('./models/WeatherData');

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/farms', require('./routes/farms'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/irrigation', require('./routes/irrigation'));
app.use('/api/chatbot', require('./routes/chatbot'));
app.use('/api/maps', require('./routes/maps'));

// Weather API integration
const WeatherService = require('./services/weatherService');
const IrrigationAI = require('./services/irrigationAI');

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-farm', (farmId) => {
    socket.join(farmId);
    console.log(`User joined farm: ${farmId}`);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Scheduled weather updates and irrigation recommendations
cron.schedule('0 */6 * * *', async () => {
  console.log('Running scheduled weather update and irrigation analysis...');
  try {
    const farms = await Farm.find();
    for (const farm of farms) {
      const weatherData = await WeatherService.getWeatherData(farm.location);
      const irrigationRecommendation = await IrrigationAI.generateRecommendation(farm, weatherData);
      
      // Save weather data
      await WeatherData.create({
        farmId: farm._id,
        ...weatherData,
        timestamp: new Date()
      });
      
      // Update irrigation schedule
      await IrrigationSchedule.findOneAndUpdate(
        { farmId: farm._id },
        {
          recommendation: irrigationRecommendation,
          lastUpdated: new Date()
        },
        { upsert: true }
      );
      
      // Notify connected clients
      io.to(farm._id.toString()).emit('irrigation-update', irrigationRecommendation);
    }
  } catch (error) {
    console.error('Scheduled task error:', error);
  }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
