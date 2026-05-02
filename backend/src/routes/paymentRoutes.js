const express = require('express');
const router = express.Router();
const { processPayment, getPaymentDetail, verifyPayment } = require('../controllers/paymentController');
const { authMiddleware } = require('../middlewares/auth');

// Process payment
router.post('/process', authMiddleware, processPayment);

// Get payment details
router.get('/booking/:booking_id', getPaymentDetail);

// Verify payment
router.get('/verify/:transaction_id', verifyPayment);

module.exports = router;
