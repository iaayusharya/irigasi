# Wheat Irrigation Manager 🌾

An AI-powered web application designed to help Indian farmers manage their wheat crop irrigation based on real-time weather data and intelligent recommendations.

## Features

### 🌤️ Weather Integration
- Real-time weather data from OpenWeatherMap API
- Temperature, humidity, wind speed, and solar radiation monitoring
- 7-day weather forecasting
- Historical weather data analysis

### 🤖 AI-Powered Recommendations
- Intelligent irrigation recommendations based on:
  - Current weather conditions
  - Wheat crop growth stages
  - Soil type and irrigation system
  - Historical data patterns
- Priority-based alerts (Low, Medium, High, Critical)
- Confidence scoring for recommendations

### 🚜 Farm Management
- Multiple farm registration and management
- Detailed farm profiles with location, soil type, and irrigation system
- Crop growth stage tracking
- Field size and water source management

### 📊 Analytics & Monitoring
- Irrigation history tracking
- Water usage analytics
- Effectiveness monitoring
- Performance insights

### 🔔 Smart Alerts
- Weather-based warnings
- Water stress alerts
- Irrigation schedule reminders
- System maintenance notifications

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Socket.io** for real-time updates
- **Node-cron** for scheduled tasks

### Frontend
- **Vanilla JavaScript** (ES6+)
- **Webpack** for bundling
- **CSS3** with modern styling
- **Font Awesome** icons
- **Google Fonts** (Poppins)

### External Services
- **OpenWeatherMap API** for weather data
- **MongoDB Atlas** (recommended for production)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- OpenWeatherMap API key

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wheat-irrigation-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/wheat-irrigation
   JWT_SECRET=your-super-secret-jwt-key
   OPENWEATHER_API_KEY=your-openweathermap-api-key
   PORT=5000
   ```

4. **Start the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Farm Management
- `GET /api/farms` - Get user's farms
- `POST /api/farms` - Create new farm
- `GET /api/farms/:id` - Get specific farm
- `PUT /api/farms/:id` - Update farm
- `DELETE /api/farms/:id` - Delete farm

### Weather Data
- `GET /api/weather/farm/:farmId` - Get weather for farm
- `GET /api/weather/forecast/:farmId` - Get weather forecast
- `GET /api/weather/history/:farmId` - Get historical weather
- `GET /api/weather/search` - Search weather by location

### Irrigation Management
- `GET /api/irrigation/recommendations/:farmId` - Get AI recommendations
- `GET /api/irrigation/schedule/:farmId` - Get irrigation schedule
- `POST /api/irrigation/record/:farmId` - Record irrigation activity
- `GET /api/irrigation/alerts/:farmId` - Get irrigation alerts
- `GET /api/irrigation/analytics/:farmId` - Get irrigation analytics

## AI Recommendation Algorithm

The irrigation recommendation system considers multiple factors:

### Weather Factors
- **Temperature**: High temperatures increase water stress
- **Humidity**: Low humidity increases evaporation
- **Wind Speed**: Higher wind speeds increase water loss
- **Solar Radiation**: Higher radiation increases water demand

### Crop Factors
- **Growth Stage**: Different stages have different water requirements
- **Critical Temperature**: Each stage has temperature thresholds
- **Water Need Coefficient**: Varies by growth stage

### Soil & System Factors
- **Soil Type**: Water retention capacity (Sandy: 0.6x, Clay: 1.4x, Loamy: 1.0x)
- **Irrigation System**: Efficiency factor (Drip: 0.9, Sprinkler: 0.8, Flood: 0.6)
- **Field Size**: Affects total water requirement

### Priority Calculation
- **Critical**: Temperature > 0.8 or Water Stress > 0.8
- **High**: Any factor > 0.6
- **Medium**: Any factor > 0.4
- **Low**: Normal conditions

## Wheat Growth Stages

1. **Germination** (0-7 days)
2. **Tillering** (7-30 days)
3. **Stem Elongation** (30-60 days)
4. **Booting** (60-75 days)
5. **Heading** (75-85 days)
6. **Flowering** (85-95 days)
7. **Grain Filling** (95-120 days)
8. **Maturity** (120+ days)

## Usage Guide

### For Farmers

1. **Registration**: Create an account with your details and location
2. **Add Farms**: Register your wheat fields with soil type and irrigation system
3. **Monitor Weather**: View real-time weather conditions for your location
4. **Get Recommendations**: Receive AI-powered irrigation advice
5. **Track Progress**: Monitor irrigation history and effectiveness
6. **Manage Alerts**: Respond to weather warnings and irrigation alerts

### Key Features for Indian Farmers

- **Localized Weather Data**: Accurate weather for Indian agricultural regions
- **Hindi/English Support**: User-friendly interface (future enhancement)
- **Mobile Responsive**: Works on smartphones and tablets
- **Offline Capability**: Basic functionality without internet (future enhancement)
- **Government Integration**: Potential integration with Indian agricultural schemes

## Development

### Project Structure
```
wheat-irrigation-manager/
├── models/                 # Database models
├── routes/                 # API routes
├── services/               # Business logic services
├── src/                    # Frontend source code
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
└── webpack.config.js      # Webpack configuration
```

### Adding New Features

1. **Backend**: Add routes in `/routes`, models in `/models`, services in `/services`
2. **Frontend**: Update `/src/index.js` and `/src/index.html`
3. **Database**: Update models as needed
4. **API**: Follow RESTful conventions

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Multi-language support (Hindi, Tamil, etc.)
- [ ] Integration with IoT sensors
- [ ] Government scheme integration
- [ ] Weather station data integration
- [ ] Advanced analytics dashboard
- [ ] SMS/WhatsApp notifications
- [ ] Offline functionality
- [ ] Multi-crop support
- [ ] Satellite imagery integration

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- OpenWeatherMap for weather data
- Indian agricultural research institutions
- Wheat farmers and agricultural experts
- Open source community

---

**Built with ❤️ for Indian Farmers** 🇮🇳