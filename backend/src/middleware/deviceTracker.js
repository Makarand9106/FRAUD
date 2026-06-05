const deviceTracker = (req, res, next) => {
    // Middleware to extract device info from headers
    req.deviceInfo = {
        fingerprint: req.headers['x-device-fingerprint'],
        userAgent: req.headers['user-agent'],
        ip: req.ip || req.connection.remoteAddress
    };
    next();
};

module.exports = deviceTracker;
