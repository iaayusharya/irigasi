const mongoose = require('mongoose');

const weatherDataSchema = new mongoose.Schema({
  farmId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farm',
    required: true
  },
  location: {
    latitude: Number,
    longitude: Number,
    city: String,
    state: String
  },
  current: {
    temperature: {
      current: Number,
      min: Number,
      max: Number,
      feelsLike: Number
    },
    humidity: Number,
    windSpeed: Number,
    windDirection: Number,
    pressure: Number,
    visibility: Number,
    uvIndex: Number,
    solarRadiation: Number,
    description: String,
    icon: String
  },
  forecast: [{
    date: Date,
    temperature: {
      min: Number,
      max: Number
    },
    humidity: Number,
    windSpeed: Number,
    solarRadiation: Number,
    precipitation: {
      probability: Number,
      amount: Number
    },
    description: String,
    icon: String
  }],
  historical: [{
    date: Date,
    temperature: {
      min: Number,
      max: Number,
      average: Number
    },
    humidity: Number,
    windSpeed: Number,
    solarRadiation: Number,
    precipitation: Number
  }],
  timestamp: {
    type: Date,
    default: Date.now
  },
  source: {
    type: String,
    default: 'OpenWeatherMap'
  }
});

module.exports = mongoose.model('WeatherData', weatherDataSchema);
