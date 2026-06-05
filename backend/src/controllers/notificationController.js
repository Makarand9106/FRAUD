const logger = require('../utils/logger');

let notifications = [];

const getNotifications = async (req, res) => {
    const userNotifications = notifications.filter(n => n.userId === req.params.userId);
    res.status(200).json({ success: true, data: userNotifications });
};

const markAsRead = async (req, res) => {
    const index = notifications.findIndex(n => n._id === req.params.id);
    if (index !== -1) {
        notifications[index].status = 'read';
    }
    res.status(200).json({ success: true, data: notifications[index] || {} });
};

module.exports = { getNotifications, markAsRead };
