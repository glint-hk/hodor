const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const { pool } = require('./config/db');
const electionRoutes = require('./routes/electionRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// --- CONFIGURATION FROM ENV ---
const PORT = process.env.PORT || 5001;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// --- SECURITY MIDDLEWARE ---
app.use(helmet({
  crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      frameAncestors: ["'self'", CLIENT_URL], 
      frameSrc: ["'self'", BASE_URL, "https://accounts.google.com"],
      objectSrc: ["'self'", BASE_URL],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'", "https://accounts.google.com", "https://apis.google.com"],
      connectSrc: ["'self'", "https://accounts.google.com", "https://oauth2.googleapis.com"]
    },
  },
}));

// --- RATE LIMITER CONFIG ---
// Limit each IP to 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  standardHeaders: true, 
  legacyHeaders: false,
  message: { message: "Too many requests, please try again later." }
});

app.use('/api', limiter);

app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));

app.use(express.json());

// --- SERVE STATIC FILES ---
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- MOUNT ROUTES ---
app.use('/api/election', electionRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// --- HEALTH CHECK ---
app.get('/', (req, res) => {
    res.json({ 
        status: 'active', 
        system: 'Hodor Voting Portal v1.0',
        timestamp: new Date()
    });
});

// --- START SERVER ---
const server = app.listen(PORT, () => {
    console.log(`🛡️  Hodor Server running on port ${PORT}`);
    console.log(`   --> Backend: ${BASE_URL}`);
    console.log(`   --> Client Allowed: ${CLIENT_URL}`);
});

// Graceful Shutdown to prevent EADDRINUSE
process.on('SIGINT', () => {
    console.log('🔻 Shutting down server...');
    server.close(() => {
        console.log('✅ Server closed. Port released.');
        process.exit(0);
    });
});