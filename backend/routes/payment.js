const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { createRazorpayOrder, verifyPayment } = require('../controllers/paymentController');

// Create a Razorpay order (pre-payment step)
router.post('/create-order', authMiddleware, createRazorpayOrder);

// Verify payment signature & save order to DB
router.post('/verify', authMiddleware, verifyPayment);

module.exports = router;
