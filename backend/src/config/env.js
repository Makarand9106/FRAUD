require('dotenv').config();

module.exports = {
    PORT: process.env.PORT || 5001,
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET || 'demo_jwt_secret',
    FRAUD_ENGINE_URL: process.env.FRAUD_ENGINE_URL || 'http://localhost:8080'
};
