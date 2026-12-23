require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  aiApiKey: process.env.AI_API_KEY,
  aiProvider: process.env.AI_PROVIDER || 'mock',
  nodeEnv: process.env.NODE_ENV || 'development',
};
