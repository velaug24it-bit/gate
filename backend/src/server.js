require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');
const { port, corsOrigin } = require('./config/env');

const app = express();

// Trust reverse proxy (Render / Vercel / Nginx) for accurate rate-limiting & IP headers
app.set('trust proxy', 1);

// Connect to database
connectDB();

// Pre-register models
require('./models/Badge');
require('./models/User');
require('./models/Subject');
require('./models/Topic');
require('./models/Question');
require('./models/Test');
require('./models/Attempt');
require('./models/Result');
require('./models/StudyMaterial');
require('./models/StudyPlan');
require('./models/Notification');

// Middleware
const allowedOrigins = (corsOrigin || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    const normalized = origin.replace(/\/$/, '');
    if (allowedOrigins.includes('*') || allowedOrigins.includes(normalized)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
app.use('/api', apiLimiter);

// Root & Health check (supports Render default '/' check as well as '/api/health')
app.get('/', (req, res) => {
  res.json({ success: true, message: 'GATEPrep API is live', health: '/api/health' });
});

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'GATEPrep API is running', timestamp: new Date() });
});

// Routes (mounted at /api and / fallback in case VITE_API_URL omits /api)
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);
app.use('/', apiRoutes);

// Error handler
app.use(errorHandler);

// Handle unmatched routes
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = port || 5000;
const server = app.listen(PORT, () => {
  console.log(`\n=========================================`);
  console.log(`🚀 GATEPrep Server running on port ${PORT}`);
  console.log(`📡 Local API:    http://localhost:${PORT}/api`);
  console.log(`💚 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`=========================================\n`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${PORT} is already in use by another process!`);
    console.error(`👉 Close other terminal instances or kill the process using port ${PORT}.\n`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});

module.exports = app;
