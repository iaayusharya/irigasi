// Demo data for testing the Wheat Irrigation Manager
// This file contains sample data to demonstrate the application features

const demoFarms = [
  {
    name: "Green Valley Wheat Farm",
    location: {
      state: "Punjab",
      district: "Ludhiana",
      village: "Kila Raipur",
      coordinates: {
        latitude: 30.9010,
        longitude: 75.8573
      }
    },
    soilType: "Loamy",
    irrigationSystem: "Drip",
    fieldSize: 5.5,
    waterSource: "Groundwater",
    cropDetails: {
      type: "Wheat",
      variety: "HD-2967",
      plantingDate: new Date("2023-11-15"),
      growthStage: "Tillering"
    }
  },
  {
    name: "Golden Harvest Fields",
    location: {
      state: "Haryana",
      district: "Karnal",
      village: "Karnal",
      coordinates: {
        latitude: 29.6857,
        longitude: 76.9905
      }
    },
    soilType: "Clay",
    irrigationSystem: "Sprinkler",
    fieldSize: 8.2,
    waterSource: "Surface Water",
    cropDetails: {
      type: "Wheat",
      variety: "PBW-343",
      plantingDate: new Date("2023-11-20"),
      growthStage: "Stem Elongation"
    }
  },
  {
    name: "Sunrise Agriculture",
    location: {
      state: "Uttar Pradesh",
      district: "Meerut",
      village: "Meerut",
      coordinates: {
        latitude: 28.9845,
        longitude: 77.7064
      }
    },
    soilType: "Sandy",
    irrigationSystem: "Flood",
    fieldSize: 12.0,
    waterSource: "Mixed",
    cropDetails: {
      type: "Wheat",
      variety: "DBW-17",
      plantingDate: new Date("2023-11-10"),
      growthStage: "Booting"
    }
  }
];

const demoWeatherData = {
  current: {
    temperature: {
      current: 28.5,
      min: 18.2,
      max: 32.1,
      feelsLike: 30.2
    },
    humidity: 65,
    windSpeed: 8.5,
    windDirection: 245,
    pressure: 1013.25,
    visibility: 10,
    uvIndex: 6,
    solarRadiation: 750,
    description: "Partly cloudy",
    icon: "02d"
  },
  forecast: [
    {
      date: new Date(Date.now() + 24 * 60 * 60 * 1000),
      temperature: { min: 20, max: 31 },
      humidity: 70,
      windSpeed: 6.2,
      solarRadiation: 680,
      precipitation: { probability: 20, amount: 0 },
      description: "Clear sky",
      icon: "01d"
    },
    {
      date: new Date(Date.now() + 48 * 60 * 60 * 1000),
      temperature: { min: 22, max: 29 },
      humidity: 75,
      windSpeed: 4.8,
      solarRadiation: 520,
      precipitation: { probability: 60, amount: 5 },
      description: "Light rain",
      icon: "10d"
    }
  ]
};

const demoRecommendations = [
  {
    shouldIrrigate: true,
    priority: "High",
    recommendedAmount: 12.5,
    unit: "mm",
    reason: "High temperature stress detected during Tillering stage. Low humidity increasing water loss.",
    confidence: 85,
    factors: {
      waterStress: 0.7,
      temperatureStress: 0.6,
      humidityFactor: 1.3,
      windFactor: 1.1,
      solarFactor: 1.2,
      soilMoistureNeed: 0.8
    }
  },
  {
    shouldIrrigate: false,
    priority: "Low",
    recommendedAmount: 0,
    unit: "mm",
    reason: "Normal conditions for Stem Elongation stage. Monitor soil moisture.",
    confidence: 78,
    factors: {
      waterStress: 0.3,
      temperatureStress: 0.2,
      humidityFactor: 1.0,
      windFactor: 0.9,
      solarFactor: 1.0,
      soilMoistureNeed: 0.4
    }
  },
  {
    shouldIrrigate: true,
    priority: "Critical",
    recommendedAmount: 18.0,
    unit: "mm",
    reason: "Critical water stress detected during Booting stage. High solar radiation increasing water demand.",
    confidence: 92,
    factors: {
      waterStress: 0.9,
      temperatureStress: 0.8,
      humidityFactor: 1.4,
      windFactor: 1.2,
      solarFactor: 1.4,
      soilMoistureNeed: 1.0
    }
  }
];

const demoAlerts = [
  {
    type: "Water Stress",
    message: "Critical water stress detected. Immediate irrigation required.",
    severity: "Critical",
    timestamp: new Date(),
    acknowledged: false
  },
  {
    type: "Weather Warning",
    message: "High temperature detected. Consider additional irrigation.",
    severity: "Warning",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    acknowledged: false
  },
  {
    type: "Weather Warning",
    message: "Heavy rain forecasted for tomorrow. Consider reducing irrigation.",
    severity: "Info",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    acknowledged: true
  }
];

const demoAnalytics = {
  period: 30,
  totalIrrigation: 156.5,
  averageIrrigation: 5.2,
  irrigationFrequency: 12,
  effectivenessDistribution: {
    "Excellent": 4,
    "Good": 6,
    "Fair": 2,
    "Poor": 0
  },
  recentHistory: [
    {
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      amount: 12.5,
      method: "Drip",
      effectiveness: "Good",
      notes: "Applied during morning hours"
    },
    {
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      amount: 8.0,
      method: "Drip",
      effectiveness: "Excellent",
      notes: "Perfect timing with weather conditions"
    }
  ]
};

// Indian states and districts for form dropdowns
const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Delhi", "Jammu and Kashmir", "Ladakh"
];

const wheatGrowingDistricts = {
  "Punjab": ["Ludhiana", "Jalandhar", "Amritsar", "Patiala", "Bathinda", "Sangrur"],
  "Haryana": ["Karnal", "Kurukshetra", "Ambala", "Panipat", "Sonipat", "Jind"],
  "Uttar Pradesh": ["Meerut", "Saharanpur", "Muzaffarnagar", "Bareilly", "Shahjahanpur", "Pilibhit"],
  "Madhya Pradesh": ["Indore", "Ujjain", "Dewas", "Shajapur", "Mandsaur", "Neemuch"],
  "Rajasthan": ["Kota", "Bundi", "Baran", "Jhalawar", "Bharatpur", "Dholpur"],
  "Gujarat": ["Ahmedabad", "Vadodara", "Rajkot", "Surat", "Gandhinagar", "Mehsana"],
  "Maharashtra": ["Nashik", "Pune", "Aurangabad", "Jalgaon", "Dhule", "Nandurbar"]
};

module.exports = {
  demoFarms,
  demoWeatherData,
  demoRecommendations,
  demoAlerts,
  demoAnalytics,
  indianStates,
  wheatGrowingDistricts
};
