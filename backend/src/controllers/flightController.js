const Flight = require('../models/Flight');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const { asyncHandler } = require('../middlewares/errorHandler');

// Search flights
exports.searchFlights = asyncHandler(async (req, res) => {
  const { from_airport, to_airport, departure_date } = req.query;

  if (!from_airport || !to_airport || !departure_date) {
    throw new ApiError('Missing required search parameters', 400);
  }

  const flights = await Flight.findAll({
    from_airport,
    to_airport,
    departure_date,
  });

  res.json(new ApiResponse(200, flights, 'Flights found successfully'));
});

// Get flight details
exports.getFlightDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const flight = await Flight.findById(id);
  if (!flight) {
    throw new ApiError('Flight not found', 404);
  }

  res.json(new ApiResponse(200, flight, 'Flight details retrieved successfully'));
});

// Get all flights (admin)
exports.getAllFlights = asyncHandler(async (req, res) => {
  const flights = await Flight.findAll();
  res.json(new ApiResponse(200, flights, 'All flights retrieved successfully'));
});

// Create flight (admin)
exports.createFlight = asyncHandler(async (req, res) => {
  const flightData = req.body;

  const flight = await Flight.create(flightData);
  res.status(201).json(new ApiResponse(201, flight, 'Flight created successfully'));
});
