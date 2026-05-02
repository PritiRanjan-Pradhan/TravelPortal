import axiosInstance from './api';

export const flightService = {
  // Search flights
  searchFlights: (filters) => {
    return axiosInstance.get('/flights/search', { params: filters });
  },

  // Get flight details
  getFlightDetail: (id) => {
    return axiosInstance.get(`/flights/${id}`);
  },

  // Get all flights (admin)
  getAllFlights: () => {
    return axiosInstance.get('/flights');
  },

  // Create flight (admin)
  createFlight: (data) => {
    return axiosInstance.post('/flights', data);
  },
};

export const bookingService = {
  // Create booking
  createBooking: (data) => {
    return axiosInstance.post('/bookings', data);
  },

  // Get booking details
  getBookingDetail: (id) => {
    return axiosInstance.get(`/bookings/${id}`);
  },

  // Get user bookings
  getUserBookings: () => {
    return axiosInstance.get('/bookings');
  },

  // Add add-ons
  addAddOns: (id, addOns) => {
    return axiosInstance.post(`/bookings/${id}/addons`, { addOns });
  },

  // Confirm booking
  confirmBooking: (id, email) => {
    return axiosInstance.post(`/bookings/${id}/confirm`, { email });
  },
};

export const userService = {
  // Register
  register: (data) => {
    return axiosInstance.post('/users/register', data);
  },

  // Login
  login: (data) => {
    return axiosInstance.post('/users/login', data);
  },

  // Get current user
  getCurrentUser: () => {
    return axiosInstance.get('/users/profile');
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
  },
};

export const paymentService = {
  // Process payment
  processPayment: (data) => {
    return axiosInstance.post('/payments/process', data);
  },

  // Get payment details
  getPaymentDetail: (bookingId) => {
    return axiosInstance.get(`/payments/booking/${bookingId}`);
  },

  // Verify payment
  verifyPayment: (transactionId) => {
    return axiosInstance.get(`/payments/verify/${transactionId}`);
  },
};
