const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3001', 10),
  mongoUri: process.env.MONGODB_URI,
  dbName: process.env.DB_NAME || 'sencha',
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
};

if (!config.mongoUri) {
  // Allow running without DB for non-DB routes, but warn
  // Server bootstrap will still fail when DB is required.
  console.warn('Warning: MONGODB_URI is not set. Database connection will fail.');
}

module.exports = config;

