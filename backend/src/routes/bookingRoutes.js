const express = require('express');
const router = express.Router();
const { createBooking, getBookingDetail, getUserBookings, addAddOns, confirmBooking } = require('../controllers/bookingController');
const { authMiddleware } = require('../middlewares/auth');

// Create booking (public - but optionally logged in users)
router.post('/', createBooking);

// User bookings (must come before /:id to avoid route conflicts)
router.get('/', authMiddleware, getUserBookings);

// Get booking details
router.get('/:id', getBookingDetail);

// Add add-ons
router.post('/:id/addons', authMiddleware, addAddOns);

// Confirm booking
router.post('/:id/confirm', confirmBooking);

module.exports = router;
