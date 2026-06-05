const User = require('../models/User');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'demo_jwt_secret', {
        expiresIn: '15m'
    });
};

const registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        
        // Mock DB implementation for demo
        res.status(201).json({
            success: true,
            data: { id: 'user_123', fullName, email, role: 'viewer' },
            token: generateToken('user_123')
        });
    } catch (error) {
        logger.error(`Error in register: ${error.message}`);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Mock DB implementation for demo
        res.status(200).json({
            success: true,
            data: { id: 'user_123', fullName: 'Demo User', email, role: 'admin' },
            token: generateToken('user_123')
        });
    } catch (error) {
        logger.error(`Error in login: ${error.message}`);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = { registerUser, loginUser };
