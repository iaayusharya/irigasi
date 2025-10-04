const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

console.log('🌾 Starting Wheat Irrigation Manager...\n');

// Start the backend server
console.log('Starting backend server...');
const server = spawn('node', ['server.js'], {
  stdio: 'inherit',
  cwd: __dirname,
  shell: true
});

// Start the frontend development server
console.log('Starting frontend development server...');
// Use shell: true for Windows compatibility
const frontend = spawn('npm', ['run', 'dev-client'], {
  stdio: 'inherit',
  cwd: __dirname,
  shell: true
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  server.kill();
  frontend.kill();
  process.exit(0);
});

server.on('error', (err) => {
  console.error('Backend server error:', err);
});

frontend.on('error', (err) => {
  console.error('Frontend server error:', err);
});

console.log('✅ Servers started successfully!');
console.log('📱 Frontend: http://localhost:3000');
console.log('🔧 Backend API: http://localhost:5000');
console.log('\nPress Ctrl+C to stop both servers');