const mongoose = require('mongoose');

const irrigationScheduleSchema = new mongoose.Schema({
  farmId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farm',
    required: true
  },
  currentRecommendation: {
    shouldIrrigate: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Low'
    },
    recommendedAmount: {
      type: Number,
      min: 0
    },
    unit: {
      type: String,
      default: 'mm'
    },
    reason: String,
    confidence: {
      type: Number,
      min: 0,
      max: 100
    }
  },
  nextIrrigation: {
    scheduledDate: Date,
    estimatedAmount: Number,
    conditions: [String]
  },
  irrigationHistory: [{
    date: Date,
    amount: Number,
    method: String,
    weatherConditions: {
      temperature: Number,
      humidity: Number,
      windSpeed: Number,
      solarRadiation: Number
    },
    effectiveness: {
      type: String,
      enum: ['Poor', 'Fair', 'Good', 'Excellent']
    },
    notes: String
  }],
  alerts: [{
    type: {
      type: String,
      enum: ['Water Stress', 'Over Irrigation', 'Weather Warning', 'System Maintenance']
    },
    message: String,
    severity: {
      type: String,
      enum: ['Info', 'Warning', 'Critical']
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    acknowledged: {
      type: Boolean,
      default: false
    }
  }],
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('IrrigationSchedule', irrigationScheduleSchema);
