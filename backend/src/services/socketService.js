const logger = require('../utils/logger');

const socketService = {
    emitToUser: (io, userId, event, data) => {
        // In a real app, track user socket IDs.
        io.emit(event, data);
        logger.info(`[SOCKET] Emitted ${event} to user ${userId}`);
    },
    broadcastAlert: (io, alert) => {
        io.emit('alert:created', alert);
        logger.info(`[SOCKET] Broadcasted alert ${alert._id}`);
    }
};

module.exports = socketService;
