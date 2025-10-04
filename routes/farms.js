const express = require('express');
const Farm = require('../models/Farm');
const User = require('../models/User');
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

// Get all farms for a user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const farms = await Farm.find({ owner: req.userId });
    res.json(farms);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new farm
router.post('/', authenticateToken, async (req, res) => {
  try {
    const farmData = {
      ...req.body,
      owner: req.userId
    };
    
    const farm = new Farm(farmData);
    await farm.save();
    
    // Add farm to user's farms array
    await User.findByIdAndUpdate(req.userId, {
      $push: { farms: farm._id }
    });
    
    res.status(201).json(farm);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get specific farm
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const farm = await Farm.findOne({ 
      _id: req.params.id, 
      owner: req.userId 
    });
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    res.json(farm);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update farm
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const farm = await Farm.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    res.json(farm);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete farm
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const farm = await Farm.findOneAndDelete({ 
      _id: req.params.id, 
      owner: req.userId 
    });
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }
    
    // Remove farm from user's farms array
    await User.findByIdAndUpdate(req.userId, {
      $pull: { farms: farm._id }
    });
    
    res.json({ message: 'Farm deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
