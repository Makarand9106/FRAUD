const logger = require('../utils/logger');

const notificationService = {
    sendSms: async (to, message) => {
        logger.info(`[MOCK SMS] To: ${to} | Message: ${message}`);
        return true;
    },
    sendEmail: async (to, subject, html) => {
        logger.info(`[MOCK EMAIL] To: ${to} | Subject: ${subject}`);
        return true;
    }
};

module.exports = notificationService;
