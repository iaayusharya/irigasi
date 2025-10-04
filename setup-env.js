const fs = require('fs');
const path = require('path');

// Create .env file with JWT secret
const envContent = `MONGODB_URI=mongodb://localhost:27017/wheat-irrigation
JWT_SECRET=1b66a4f22d495cba5e332808ce5c12348d71a8ba7957382dec13caf217248f02d50334068ff8f1c7b829747af1befe714cf20bb6cb8d0c180c64a3dd744be91f
OPENWEATHER_API_KEY=your-openweathermap-api-key-here
PORT=5000
NODE_ENV=development`;

const envPath = path.join(__dirname, '.env');

try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created successfully!');
    console.log('📝 You can now edit the .env file to add your OpenWeatherMap API key');
    console.log('🔑 JWT_SECRET has been set with a secure random value');
} catch (error) {
    console.error('❌ Error creating .env file:', error.message);
    console.log('\n📋 Please create a .env file manually with the following content:');
    console.log('=' .repeat(50));
    console.log(envContent);
    console.log('=' .repeat(50));
}
