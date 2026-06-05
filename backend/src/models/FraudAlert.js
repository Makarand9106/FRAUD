const mongoose = require('mongoose');

const fraudAlertSchema = new mongoose.Schema({
    transactionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Transaction', required: true },
    userId: { type: String, required: true },
    alertType: { type: String, required: true },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
    triggeredRules: [String],
    riskScore: { type: Number, required: true },
    recommendation: { type: String },
    status: { type: String, enum: ['open', 'investigating', 'resolved', 'false_positive'], default: 'open' },
    resolvedBy: { type: String },
    resolvedAt: { type: Date },
    notes: { type: String },
    createdAt: { type: Date, default: Date.now }
});

fraudAlertSchema.index({ userId: 1, createdAt: -1 });
fraudAlertSchema.index({ status: 1, severity: 1 });

module.exports = mongoose.model('FraudAlert', fraudAlertSchema);
