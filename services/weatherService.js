const axios = require('axios');

class WeatherService {
  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY || 'your-openweather-api-key';
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
  }

  async getWeatherData(location) {
    try {
      const { latitude, longitude } = location;
      
      // Get current weather
      const currentResponse = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      // Get 5-day forecast
      const forecastResponse = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      // Get historical data (last 5 days)
      const historicalData = await this.getHistoricalWeather(latitude, longitude);

      return {
        location: {
          latitude,
          longitude,
          city: currentResponse.data.name,
          state: currentResponse.data.sys.country
        },
        current: {
          temperature: {
            current: currentResponse.data.main.temp,
            min: currentResponse.data.main.temp_min,
            max: currentResponse.data.main.temp_max,
            feelsLike: currentResponse.data.main.feels_like
          },
          humidity: currentResponse.data.main.humidity,
          windSpeed: currentResponse.data.wind.speed,
          windDirection: currentResponse.data.wind.deg,
          pressure: currentResponse.data.main.pressure,
          visibility: currentResponse.data.visibility / 1000, // Convert to km
          uvIndex: currentResponse.data.uvi || 0,
          solarRadiation: this.calculateSolarRadiation(currentResponse.data),
          description: currentResponse.data.weather[0].description,
          icon: currentResponse.data.weather[0].icon
        },
        forecast: this.processForecast(forecastResponse.data.list),
        historical: historicalData
      };
    } catch (error) {
      console.error('Weather API error:', error.message);
      throw new Error('Failed to fetch weather data');
    }
  }

  async getWeatherForecast(location, days = 7) {
    try {
      const { latitude, longitude } = location;
      
      const response = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      return this.processForecast(response.data.list, days);
    } catch (error) {
      console.error('Weather forecast error:', error.message);
      throw new Error('Failed to fetch weather forecast');
    }
  }

  async getHistoricalWeather(lat, lon) {
    try {
      // For demo purposes, we'll generate mock historical data
      // In production, you would use a historical weather API
      const historicalData = [];
      const today = new Date();
      
      for (let i = 5; i >= 1; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        historicalData.push({
          date: date,
          temperature: {
            min: 15 + Math.random() * 10,
            max: 25 + Math.random() * 15,
            average: 20 + Math.random() * 12
          },
          humidity: 40 + Math.random() * 40,
          windSpeed: 2 + Math.random() * 8,
          solarRadiation: 200 + Math.random() * 400,
          precipitation: Math.random() * 10
        });
      }
      
      return historicalData;
    } catch (error) {
      console.error('Historical weather error:', error.message);
      return [];
    }
  }

  processForecast(forecastList, days = 7) {
    const dailyForecast = {};
    
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toDateString();
      
      if (!dailyForecast[dateKey]) {
        dailyForecast[dateKey] = {
          date: date,
          temperature: { min: item.main.temp, max: item.main.temp },
          humidity: item.main.humidity,
          windSpeed: item.wind.speed,
          solarRadiation: this.calculateSolarRadiation(item),
          precipitation: {
            probability: item.pop * 100,
            amount: item.rain ? item.rain['3h'] || 0 : 0
          },
          description: item.weather[0].description,
          icon: item.weather[0].icon
        };
      } else {
        // Update min/max temperatures
        dailyForecast[dateKey].temperature.min = Math.min(
          dailyForecast[dateKey].temperature.min,
          item.main.temp
        );
        dailyForecast[dateKey].temperature.max = Math.max(
          dailyForecast[dateKey].temperature.max,
          item.main.temp
        );
      }
    });
    
    return Object.values(dailyForecast).slice(0, days);
  }

  calculateSolarRadiation(weatherData) {
    // Estimate solar radiation based on weather conditions
    const cloudCover = weatherData.clouds ? weatherData.clouds.all : 0;
    const maxRadiation = 1000; // W/m²
    const baseRadiation = maxRadiation * (1 - cloudCover / 100);
    
    // Adjust for time of day (simplified)
    const hour = new Date().getHours();
    const timeFactor = Math.sin((hour - 6) * Math.PI / 12);
    
    return Math.max(0, baseRadiation * timeFactor);
  }

  // Get weather data for multiple Indian cities
  async getIndianCitiesWeather() {
    const indianCities = [
      { name: 'Delhi', lat: 28.6139, lon: 77.2090 },
      { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
      { name: 'Bangalore', lat: 12.9716, lon: 77.5946 },
      { name: 'Chennai', lat: 13.0827, lon: 80.2707 },
      { name: 'Kolkata', lat: 22.5726, lon: 88.3639 },
      { name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
      { name: 'Pune', lat: 18.5204, lon: 73.8567 },
      { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714 }
    ];

    const weatherPromises = indianCities.map(city => 
      this.getWeatherData({ latitude: city.lat, longitude: city.lon })
        .catch(error => ({ city: city.name, error: error.message }))
    );

    return Promise.all(weatherPromises);
  }
}

module.exports = new WeatherService();
