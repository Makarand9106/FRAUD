const logger = require('../utils/logger');

const riskProfileService = {
    updateProfile: async (userId, transaction) => {
        logger.info(`[MOCK] Updating Risk Profile for User: ${userId}`);
        return true;
    }
};

module.exports = riskProfileService;
