const logger = require('../utils/logger');

// Using mock alerts array for demo purposes
let alerts = [];

const getAlerts = async (req, res) => {
    try {
        res.status(200).json({ success: true, data: alerts });
    } catch (error) {
        logger.error(`Error fetching alerts: ${error.message}`);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const getAlertById = async (req, res) => {
    try {
        const alert = alerts.find(a => a._id === req.params.id);
        if (!alert) return res.status(404).json({ success: false, error: 'Alert not found' });
        res.status(200).json({ success: true, data: alert });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const resolveAlert = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const alertIndex = alerts.findIndex(a => a._id === req.params.id);
        if (alertIndex === -1) return res.status(404).json({ success: false, error: 'Alert not found' });
        
        alerts[alertIndex].status = status;
        alerts[alertIndex].notes = notes;
        alerts[alertIndex].resolvedAt = new Date();
        
        // Notify via socket
        if (req.io) {
            req.io.emit('alert:updated', alerts[alertIndex]);
        }
        
        res.status(200).json({ success: true, data: alerts[alertIndex] });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = { getAlerts, getAlertById, resolveAlert };
