module.exports = {
  // Flight statuses
  FLIGHT_STATUS: {
    AVAILABLE: 'available',
    BOOKED: 'booked',
    CANCELLED: 'cancelled',
  },

  // Booking statuses
  BOOKING_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
  },

  // Payment statuses
  PAYMENT_STATUS: {
    PENDING: 'pending',
    COMPLETED: 'completed',
    FAILED: 'failed',
    REFUNDED: 'refunded',
  },

  // Add-on types
  ADDON_TYPES: {
    BAGGAGE: 'baggage',
    SEAT: 'seat',
    MEAL: 'meal',
    INSURANCE: 'insurance',
  },

  // User roles
  USER_ROLES: {
    CUSTOMER: 'customer',
    ADMIN: 'admin',
    AGENT: 'agent',
  },

  // API Response Messages
  MESSAGES: {
    SUCCESS: 'Operation successful',
    ERROR: 'An error occurred',
    UNAUTHORIZED: 'Unauthorized access',
    NOT_FOUND: 'Resource not found',
    VALIDATION_ERROR: 'Validation error',
  },
};
