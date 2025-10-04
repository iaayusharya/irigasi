class IrrigationAI {
  constructor() {
    // Wheat crop growth stages and their water requirements
    this.growthStages = {
      'Germination': { waterNeed: 0.3, criticalTemp: 35, optimalTemp: 20 },
      'Tillering': { waterNeed: 0.5, criticalTemp: 38, optimalTemp: 22 },
      'Stem Elongation': { waterNeed: 0.7, criticalTemp: 40, optimalTemp: 25 },
      'Booting': { waterNeed: 0.8, criticalTemp: 42, optimalTemp: 28 },
      'Heading': { waterNeed: 0.9, criticalTemp: 45, optimalTemp: 30 },
      'Flowering': { waterNeed: 1.0, criticalTemp: 45, optimalTemp: 32 },
      'Grain Filling': { waterNeed: 0.8, criticalTemp: 42, optimalTemp: 30 },
      'Maturity': { waterNeed: 0.3, criticalTemp: 40, optimalTemp: 28 }
    };

    // Soil type water retention factors
    this.soilFactors = {
      'Sandy': 0.6,
      'Clay': 1.4,
      'Loamy': 1.0,
      'Silty': 1.2,
      'Mixed': 1.1
    };

    // Irrigation system efficiency
    this.systemEfficiency = {
      'Drip': 0.9,
      'Sprinkler': 0.8,
      'Flood': 0.6,
      'Manual': 0.7
    };
  }

  async generateRecommendation(farm, weatherData) {
    try {
      const currentStage = farm.cropDetails.growthStage;
      const stageData = this.growthStages[currentStage];
      
      if (!stageData) {
        return this.getDefaultRecommendation('Invalid growth stage');
      }

      // Calculate water stress factors
      const waterStress = this.calculateWaterStress(weatherData, stageData);
      const temperatureStress = this.calculateTemperatureStress(weatherData, stageData);
      const humidityFactor = this.calculateHumidityFactor(weatherData);
      const windFactor = this.calculateWindFactor(weatherData);
      const solarFactor = this.calculateSolarFactor(weatherData);

      // Calculate soil moisture requirement
      const soilMoistureNeed = this.calculateSoilMoistureNeed(
        farm, weatherData, stageData
      );

      // Determine if irrigation is needed
      const shouldIrrigate = this.shouldIrrigate(
        waterStress, temperatureStress, soilMoistureNeed
      );

      // Calculate irrigation amount
      const recommendedAmount = shouldIrrigate ? 
        this.calculateIrrigationAmount(farm, weatherData, stageData) : 0;

      // Determine priority
      const priority = this.determinePriority(
        waterStress, temperatureStress, soilMoistureNeed
      );

      // Generate reason
      const reason = this.generateReason(
        waterStress, temperatureStress, humidityFactor, 
        windFactor, solarFactor, currentStage
      );

      // Calculate confidence
      const confidence = this.calculateConfidence(weatherData, farm);

      return {
        shouldIrrigate,
        priority,
        recommendedAmount: Math.round(recommendedAmount * 10) / 10,
        unit: 'mm',
        reason,
        confidence,
        factors: {
          waterStress,
          temperatureStress,
          humidityFactor,
          windFactor,
          solarFactor,
          soilMoistureNeed
        }
      };
    } catch (error) {
      console.error('AI recommendation error:', error);
      return this.getDefaultRecommendation('AI analysis failed');
    }
  }

  calculateWaterStress(weatherData, stageData) {
    const { humidity, temperature } = weatherData.current;
    const { waterNeed } = stageData;
    
    // Higher temperature and lower humidity increase water stress
    const tempFactor = Math.max(0, (temperature.current - 20) / 20);
    const humidityFactor = Math.max(0, (60 - humidity) / 60);
    
    return Math.min(1, (tempFactor + humidityFactor) * waterNeed);
  }

  calculateTemperatureStress(weatherData, stageData) {
    const { temperature } = weatherData.current;
    const { criticalTemp, optimalTemp } = stageData;
    
    if (temperature.current > criticalTemp) {
      return 1.0; // Critical stress
    }
    
    if (temperature.current > optimalTemp) {
      return (temperature.current - optimalTemp) / (criticalTemp - optimalTemp);
    }
    
    return 0; // No stress
  }

  calculateHumidityFactor(weatherData) {
    const { humidity } = weatherData.current;
    
    // Lower humidity increases water loss
    if (humidity < 30) return 1.5;
    if (humidity < 50) return 1.2;
    if (humidity < 70) return 1.0;
    return 0.8;
  }

  calculateWindFactor(weatherData) {
    const { windSpeed } = weatherData.current;
    
    // Higher wind speed increases evaporation
    if (windSpeed > 15) return 1.5;
    if (windSpeed > 10) return 1.3;
    if (windSpeed > 5) return 1.1;
    return 1.0;
  }

  calculateSolarFactor(weatherData) {
    const { solarRadiation } = weatherData.current;
    
    // Higher solar radiation increases water demand
    if (solarRadiation > 800) return 1.4;
    if (solarRadiation > 600) return 1.2;
    if (solarRadiation > 400) return 1.0;
    return 0.8;
  }

  calculateSoilMoistureNeed(farm, weatherData, stageData) {
    const { waterNeed } = stageData;
    const soilFactor = this.soilFactors[farm.soilType] || 1.0;
    const systemFactor = this.systemEfficiency[farm.irrigationSystem] || 0.8;
    
    return waterNeed * soilFactor / systemFactor;
  }

  shouldIrrigate(waterStress, temperatureStress, soilMoistureNeed) {
    // Irrigate if any stress factor is high or soil moisture need is critical
    return waterStress > 0.6 || temperatureStress > 0.7 || soilMoistureNeed > 0.8;
  }

  calculateIrrigationAmount(farm, weatherData, stageData) {
    const baseAmount = stageData.waterNeed * 10; // Base amount in mm
    const soilFactor = this.soilFactors[farm.soilType] || 1.0;
    const systemFactor = this.systemEfficiency[farm.irrigationSystem] || 0.8;
    
    // Adjust for weather conditions
    const weatherAdjustment = this.calculateWeatherAdjustment(weatherData);
    
    return baseAmount * soilFactor * weatherAdjustment / systemFactor;
  }

  calculateWeatherAdjustment(weatherData) {
    const { temperature, humidity, windSpeed, solarRadiation } = weatherData.current;
    
    let adjustment = 1.0;
    
    // Temperature adjustment
    if (temperature.current > 35) adjustment += 0.3;
    else if (temperature.current > 30) adjustment += 0.2;
    else if (temperature.current > 25) adjustment += 0.1;
    
    // Humidity adjustment
    if (humidity < 30) adjustment += 0.4;
    else if (humidity < 50) adjustment += 0.2;
    
    // Wind adjustment
    if (windSpeed > 15) adjustment += 0.3;
    else if (windSpeed > 10) adjustment += 0.2;
    
    // Solar radiation adjustment
    if (solarRadiation > 800) adjustment += 0.2;
    else if (solarRadiation > 600) adjustment += 0.1;
    
    return Math.min(2.0, adjustment); // Cap at 2x
  }

  determinePriority(waterStress, temperatureStress, soilMoistureNeed) {
    if (temperatureStress > 0.8 || waterStress > 0.8) return 'Critical';
    if (temperatureStress > 0.6 || waterStress > 0.6 || soilMoistureNeed > 0.8) return 'High';
    if (temperatureStress > 0.4 || waterStress > 0.4 || soilMoistureNeed > 0.6) return 'Medium';
    return 'Low';
  }

  generateReason(waterStress, temperatureStress, humidityFactor, windFactor, solarFactor, stage) {
    const reasons = [];
    
    if (temperatureStress > 0.7) {
      reasons.push(`High temperature stress detected during ${stage} stage`);
    }
    
    if (waterStress > 0.6) {
      reasons.push('High water stress due to weather conditions');
    }
    
    if (humidityFactor > 1.2) {
      reasons.push('Low humidity increasing water loss');
    }
    
    if (windFactor > 1.3) {
      reasons.push('High wind speed increasing evaporation');
    }
    
    if (solarFactor > 1.2) {
      reasons.push('High solar radiation increasing water demand');
    }
    
    if (reasons.length === 0) {
      return `Normal conditions for ${stage} stage. Monitor soil moisture.`;
    }
    
    return reasons.join('. ') + '.';
  }

  calculateConfidence(weatherData, farm) {
    let confidence = 80; // Base confidence
    
    // Reduce confidence if weather data is incomplete
    if (!weatherData.current.solarRadiation) confidence -= 10;
    if (!weatherData.current.windSpeed) confidence -= 5;
    
    // Reduce confidence for new farms (less historical data)
    const daysSinceCreation = (new Date() - farm.createdAt) / (1000 * 60 * 60 * 24);
    if (daysSinceCreation < 7) confidence -= 15;
    else if (daysSinceCreation < 30) confidence -= 5;
    
    return Math.max(50, Math.min(95, confidence));
  }

  getDefaultRecommendation(reason) {
    return {
      shouldIrrigate: false,
      priority: 'Low',
      recommendedAmount: 0,
      unit: 'mm',
      reason: reason,
      confidence: 50,
      factors: {
        waterStress: 0,
        temperatureStress: 0,
        humidityFactor: 1,
        windFactor: 1,
        solarFactor: 1,
        soilMoistureNeed: 0
      }
    };
  }

  // Generate alerts based on weather and irrigation conditions
  generateAlerts(farm, weatherData, recommendation) {
    const alerts = [];
    
    if (recommendation.priority === 'Critical') {
      alerts.push({
        type: 'Water Stress',
        message: 'Critical water stress detected. Immediate irrigation required.',
        severity: 'Critical'
      });
    }
    
    if (weatherData.current.temperature.current > 40) {
      alerts.push({
        type: 'Weather Warning',
        message: 'Extreme temperature detected. Consider additional irrigation.',
        severity: 'Warning'
      });
    }
    
    if (weatherData.current.humidity < 20) {
      alerts.push({
        type: 'Weather Warning',
        message: 'Very low humidity. High evaporation risk.',
        severity: 'Warning'
      });
    }
    
    if (weatherData.forecast && weatherData.forecast[0]) {
      const tomorrow = weatherData.forecast[0];
      if (tomorrow.precipitation.probability > 80 && tomorrow.precipitation.amount > 10) {
        alerts.push({
          type: 'Weather Warning',
          message: 'Heavy rain forecasted. Consider reducing irrigation.',
          severity: 'Info'
        });
      }
    }
    
    return alerts;
  }
}

module.exports = new IrrigationAI();