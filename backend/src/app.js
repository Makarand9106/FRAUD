const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const http = require('http');
const { initSocket } = require('./config/socket');
const logger = require('./utils/logger');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = initSocket(server);

// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Make io accessible in routes
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Import Routes
const routes = require('./routes');

// Use Routes
app.use('/api/v1', routes);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

// Start Server
const PORT = process.env.PORT || 5000;
if (require.main === module) {
    server.listen(PORT, () => {
        logger.info(`Backend server running on port ${PORT}`);
    });
}

module.exports = { app, server };
