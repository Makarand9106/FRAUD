const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    accountNumber: { type: String, required: true, unique: true },
    balance: { type: Number, required: true, default: 0 },
    currency: { type: String, required: true, default: 'INR' },
    type: { type: String, enum: ['savings', 'checking', 'credit'], required: true },
    status: { type: String, enum: ['active', 'frozen', 'closed'], default: 'active' },
    dailyLimit: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Account', accountSchema);
