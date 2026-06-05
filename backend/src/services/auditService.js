const logger = require('../utils/logger');

const auditService = {
    logAction: async (userId, action, resource, resourceId, ip, ua) => {
        logger.info(`[MOCK AUDIT] ${action} on ${resource}/${resourceId} by ${userId}`);
        return true;
    }
};

module.exports = auditService;
