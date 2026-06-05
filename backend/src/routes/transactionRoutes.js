const express = require('express');
const router = express.Router();
const { createTransaction, getTransactions } = require('../controllers/transactionController');

// In a real app, we would add auth and validation middlewares here
router.post('/', createTransaction);
router.get('/', getTransactions);

module.exports = router;
