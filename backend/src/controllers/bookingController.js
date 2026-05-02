const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const { asyncHandler } = require('../middlewares/errorHandler');
const { sendBookingConfirmation } = require('../services/emailService');

// Create booking
exports.createBooking = asyncHandler(async (req, res) => {
  const { flight_id, passenger_info, total_amount } = req.body;
  const user_id = req.user?.id;

  if (!flight_id || !passenger_info) {
    throw new ApiError('Missing required booking information', 400);
  }

  // Check flight availability
  const flight = await Flight.findById(flight_id);
  if (!flight) {
    throw new ApiError('Flight not found', 404);
  }

  if (flight.available_seats < passenger_info.length) {
    throw new ApiError('Not enough available seats', 400);
  }

  // Create booking
  const booking = await Booking.create({
    user_id,
    flight_id,
    passenger_info,
    total_amount,
    booking_status: 'pending',
  });

  // Update flight available seats
  await Flight.updateAvailableSeats(flight_id, passenger_info.length);

  res.status(201).json(new ApiResponse(201, booking, 'Booking created successfully'));
});

// Get booking details
exports.getBookingDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const booking = await Booking.findById(id);
  if (!booking) {
    throw new ApiError('Booking not found', 404);
  }

  res.json(new ApiResponse(200, booking, 'Booking details retrieved successfully'));
});

// Get user bookings
exports.getUserBookings = asyncHandler(async (req, res) => {
  const user_id = req.user?.id;

  const bookings = await Booking.findByUserId(user_id);
  res.json(new ApiResponse(200, bookings, 'User bookings retrieved successfully'));
});

// Add add-ons to booking
exports.addAddOns = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { addOns } = req.body;

  if (!Array.isArray(addOns) || addOns.length === 0) {
    throw new ApiError('Invalid add-ons data', 400);
  }

  const booking = await Booking.findById(id);
  if (!booking) {
    throw new ApiError('Booking not found', 404);
  }

  const results = [];
  for (const addon of addOns) {
    const result = await Booking.addAddOns(id, addon);
    results.push(result);
  }

  res.json(new ApiResponse(200, results, 'Add-ons added successfully'));
});

// Confirm booking
exports.confirmBooking = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;

  const booking = await Booking.findById(id);
  if (!booking) {
    throw new ApiError('Booking not found', 404);
  }

  // Update booking status
  const updatedBooking = await Booking.updateStatus(id, 'confirmed');

  // Send confirmation email
  await sendBookingConfirmation(email, {
    passengerName: booking.passenger_info[0]?.name || 'Valued Customer',
    bookingRef: booking.booking_reference,
    airline: booking.airline,
    flightNumber: booking.flight_number,
    departure: booking.from_airport,
    departureTime: new Date(booking.departure_time).toLocaleString(),
    arrival: booking.to_airport,
    arrivalTime: new Date(booking.arrival_time).toLocaleString(),
    totalAmount: booking.total_amount,
  });

  res.json(new ApiResponse(200, updatedBooking, 'Booking confirmed successfully'));
});
