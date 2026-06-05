const mongoose = require('mongoose');

const riskProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    avgTransactionAmount: { type: Number, default: 0 },
    stdDevAmount: { type: Number, default: 0 },
    commonMerchantCategories: [{ type: String }],
    commonLocations: [{
        city: String,
        country: String,
        frequency: Number
    }],
    typicalTransactionHours: [{ type: Number }], // 0-23
    velocityBaseline: {
        txPer1h: { type: Number, default: 0 },
        txPer24h: { type: Number, default: 0 }
    },
    riskTier: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
    lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RiskProfile', riskProfileSchema);
