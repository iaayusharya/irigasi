const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    state: {
      type: String,
      required: true
    },
    district: {
      type: String,
      required: true
    },
    village: {
      type: String,
      required: true
    },
    coordinates: {
      latitude: {
        type: Number,
        required: true
      },
      longitude: {
        type: Number,
        required: true
      }
    }
  },
  cropDetails: {
    type: {
      type: String,
      default: 'Wheat'
    },
    variety: String,
    plantingDate: Date,
    expectedHarvestDate: Date,
    growthStage: {
      type: String,
      enum: ['Germination', 'Tillering', 'Stem Elongation', 'Booting', 'Heading', 'Flowering', 'Grain Filling', 'Maturity'],
      default: 'Germination'
    }
  },
  soilType: {
    type: String,
    enum: ['Sandy', 'Clay', 'Loamy', 'Silty', 'Mixed'],
    required: true
  },
  irrigationSystem: {
    type: String,
    enum: ['Drip', 'Sprinkler', 'Flood', 'Manual'],
    required: true
  },
  fieldSize: {
    type: Number,
    required: true,
    min: 0
  },
  waterSource: {
    type: String,
    enum: ['Groundwater', 'Surface Water', 'Rainwater', 'Mixed'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Farm', farmSchema);
