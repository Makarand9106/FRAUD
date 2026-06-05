const sendResponse = (res, statusCode, success, data, message = null) => {
    const payload = { success };
    if (message) payload.message = message;
    if (data) payload.data = data;
    
    return res.status(statusCode).json(payload);
};

module.exports = { sendResponse };
