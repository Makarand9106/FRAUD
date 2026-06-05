const logger = require('../utils/logger');

let users = [
    { _id: 'user_123', fullName: 'Demo User', email: 'demo@bank.com', role: 'admin', isActive: true }
];

const getUsers = async (req, res) => {
    res.status(200).json({ success: true, data: users });
};

const getUserById = async (req, res) => {
    const user = users.find(u => u._id === req.params.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.status(200).json({ success: true, data: user });
};

const updateUser = async (req, res) => {
    const userIndex = users.findIndex(u => u._id === req.params.id);
    if (userIndex === -1) return res.status(404).json({ success: false, error: 'User not found' });
    
    users[userIndex] = { ...users[userIndex], ...req.body };
    res.status(200).json({ success: true, data: users[userIndex] });
};

module.exports = { getUsers, getUserById, updateUser };
