const logger = require('../utils/logger');

const auditLogger = (action) => {
    return (req, res, next) => {
        logger.info(`[AUDIT] Action: ${action} | User: ${req.user ? req.user.id : 'Guest'} | IP: ${req.ip}`);
        next();
    };
};

module.exports = auditLogger;
