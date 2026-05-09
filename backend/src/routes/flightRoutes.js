const express = require('express');
const router = express.Router();
const { searchFlights, getFlightDetail, getAllFlights, createFlight } = require('../controllers/flightController');
const { authMiddleware, adminMiddleware } = require('../middlewares/auth');

// Public routes
router.get('/search', searchFlights);
router.get('/:id', getFlightDetail);

// Admin routes
router.get('/', authMiddleware, adminMiddleware, getAllFlights);
router.post('/', authMiddleware, adminMiddleware, createFlight);

module.exports = router;
