const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const { asyncHandler } = require('../middlewares/errorHandler');

// Process payment (Mock implementation)
exports.processPayment = asyncHandler(async (req, res) => {
  const { booking_id, amount, payment_method } = req.body;

  if (!booking_id || !amount || !payment_method) {
    throw new ApiError('Missing required payment information', 400);
  }

  // Verify booking exists
  const booking = await Booking.findById(booking_id);
  if (!booking) {
    throw new ApiError('Booking not found', 404);
  }

  // Mock payment processing
  const transaction_id = 'TXN' + Date.now();
  
  // Simulate 95% success rate
  const isSuccess = Math.random() > 0.05;
  const payment_status = isSuccess ? 'completed' : 'failed';

  // Create payment record
  const payment = await Payment.create({
    booking_id,
    amount,
    payment_method,
    transaction_id,
    payment_status,
  });

  // If payment successful, update booking status
  if (isSuccess) {
    await Booking.updateStatus(booking_id, 'completed');
  }

  res.json(new ApiResponse(200, payment, 'Payment processed successfully'));
});

// Get payment details
exports.getPaymentDetail = asyncHandler(async (req, res) => {
  const { booking_id } = req.params;

  const payment = await Payment.findByBookingId(booking_id);
  if (!payment) {
    throw new ApiError('Payment not found', 404);
  }

  res.json(new ApiResponse(200, payment, 'Payment details retrieved successfully'));
});

// Verify payment
exports.verifyPayment = asyncHandler(async (req, res) => {
  const { transaction_id } = req.params;

  // In production, this would verify with payment gateway
  // For now, return mock verification
  const verification = {
    transaction_id,
    verified: true,
    timestamp: new Date(),
  };

  res.json(new ApiResponse(200, verification, 'Payment verified successfully'));
});
