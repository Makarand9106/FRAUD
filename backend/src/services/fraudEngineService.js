const axios = require('axios');
const logger = require('../utils/logger');

const FRAUD_ENGINE_URL = process.env.FRAUD_ENGINE_URL || 'http://localhost:8080';

const analyzeTransaction = async (transactionData) => {
    try {
        const response = await axios.post(`${FRAUD_ENGINE_URL}/analyze`, transactionData);
        return response.data;
    } catch (error) {
        logger.error(`Error communicating with C++ Fraud Engine: ${error.message}`);
        
        // Fallback or default response if engine is down
        return {
            riskScore: 0,
            isFraud: false,
            severity: 'low',
            triggeredRules: [],
            recommendation: 'APPROVE',
            processingTimeMs: 0,
            error: 'Fraud Engine Unavailable'
        };
    }
};

module.exports = { analyzeTransaction };
