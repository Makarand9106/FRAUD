const express = require('express');
const router = express.Router();
const { getAlerts, getAlertById, resolveAlert } = require('../controllers/fraudController');

router.get('/alerts', getAlerts);
router.get('/alerts/:id', getAlertById);
router.patch('/alerts/:id/resolve', resolveAlert);

module.exports = router;
