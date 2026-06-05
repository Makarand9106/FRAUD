const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    fingerprint: { type: String, required: true, unique: true },
    userAgent: { type: String },
    browser: { type: String },
    os: { type: String },
    deviceType: { type: String },
    ipHistory: [{
        ip: String,
        timestamp: { type: Date, default: Date.now },
        location: String
    }],
    firstSeen: { type: Date, default: Date.now },
    lastSeen: { type: Date, default: Date.now },
    isTrusted: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false }
});

deviceSchema.index({ fingerprint: 1 });
deviceSchema.index({ userId: 1 });

module.exports = mongoose.model('Device', deviceSchema);
