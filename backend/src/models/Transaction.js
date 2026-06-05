const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    accountId: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, default: 'INR' },
    merchantName: { type: String },
    merchantCategory: { type: String },
    location: {
        lat: Number,
        lng: Number,
        city: String,
        country: String
    },
    deviceId: { type: String },
    ipAddress: { type: String },
    channel: { type: String, enum: ['online', 'atm', 'pos'], default: 'online' },
    status: { type: String, enum: ['pending', 'approved', 'blocked', 'flagged'], default: 'pending' },
    riskScore: { type: Number, min: 0, max: 100, default: 0 },
    fraudEngineResponse: {
        triggeredRules: [String],
        recommendation: String,
        processingTimeMs: Number
    },
    timestamp: { type: Date, default: Date.now },
    processedAt: { type: Date }
});

// Indexes as per design
transactionSchema.index({ accountId: 1, timestamp: -1 });
transactionSchema.index({ userId: 1, timestamp: -1 });
transactionSchema.index({ riskScore: -1 });
transactionSchema.index({ status: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
