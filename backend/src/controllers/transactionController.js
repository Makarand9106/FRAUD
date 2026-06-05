const { analyzeTransaction } = require('../services/fraudEngineService');
const logger = require('../utils/logger');

let transactions = [];
let alerts = [];

const createTransaction = async (req, res) => {
    try {
        const transactionData = req.body;
        
        // 1. Process via C++ Fraud Engine
        const engineResult = await analyzeTransaction({
            transactionId: transactionData.transactionId || `TXN${Date.now()}`,
            userId: transactionData.userId || 'user_123',
            accountId: transactionData.accountId || 'acc_123',
            amount: transactionData.amount || 0,
            currency: transactionData.currency || 'INR',
            merchantCategory: transactionData.merchantCategory || 'RETAIL',
            location: transactionData.location || { lat: 0, lng: 0, city: '', country: '' },
            deviceId: transactionData.deviceId || 'device_123',
            ipAddress: transactionData.ipAddress || '127.0.0.1',
            timestamp: new Date().toISOString(),
            previousLocation: transactionData.previousLocation || { lat: 0, lng: 0, city: '', country: '' },
            previousTimestamp: transactionData.previousTimestamp || new Date().toISOString()
        });
        
        // 2. Determine status based on recommendation
        let status = 'pending';
        if (engineResult.recommendation === 'BLOCK') status = 'blocked';
        else if (engineResult.recommendation === 'APPROVE') status = 'approved';
        else if (engineResult.recommendation === 'FLAG' || engineResult.recommendation === 'REVIEW') status = 'flagged';
        
        // 3. Save Transaction
        const transaction = {
            ...transactionData,
            _id: `id_${Date.now()}`,
            status,
            riskScore: engineResult.riskScore,
            fraudEngineResponse: engineResult,
            processedAt: new Date()
        };
        transactions.unshift(transaction);
        
        // 4. Create Fraud Alert if risky
        if (engineResult.isFraud || engineResult.riskScore >= 70) {
            const alert = {
                _id: `alert_${Date.now()}`,
                transactionId: transaction._id,
                userId: transaction.userId,
                alertType: 'High Risk Transaction',
                severity: engineResult.severity,
                triggeredRules: engineResult.triggeredRules,
                riskScore: engineResult.riskScore,
                recommendation: engineResult.recommendation
            };
            alerts.unshift(alert);
            
            // Notify via Socket.io
            if (req.io) {
                req.io.emit('alert:created', alert);
            }
        }
        
        // Notify via Socket.io
        if (req.io) {
            req.io.emit('transaction:new', transaction);
            if (status === 'flagged' || status === 'blocked') {
                req.io.emit('transaction:flagged', transaction);
            }
        }
        
        res.status(201).json({
            success: true,
            data: transaction
        });
    } catch (error) {
        logger.error(`Error in createTransaction: ${error.message}`);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const getTransactions = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit, 10) || 50;
        res.status(200).json({ success: true, data: transactions.slice(0, limit) });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = { createTransaction, getTransactions };

