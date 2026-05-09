const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Booking {
  static async create(bookingData) {
    const { user_id, flight_id, passenger_info, total_amount, booking_status } = bookingData;
    const bookingRef = 'BK' + Date.now();

    const result = await pool.query(
      `INSERT INTO bookings (id, user_id, flight_id, booking_reference, passenger_info, total_amount, booking_status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       RETURNING *`,
      [uuidv4(), user_id, flight_id, bookingRef, JSON.stringify(passenger_info), total_amount, booking_status]
    );

    return result.rows[0];
  }

  static async findById(id) {
    const result = await pool.query(
      `SELECT b.*, f.airline, f.flight_number, f.from_airport, f.to_airport, 
              f.departure_time, f.arrival_time, f.base_price
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       WHERE b.id = $1`,
      [id]
    );
    return result.rows[0];
  }

  static async findByReference(reference) {
    const result = await pool.query(
      `SELECT b.*, f.airline, f.flight_number, f.from_airport, f.to_airport, 
              f.departure_time, f.arrival_time, f.base_price
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       WHERE b.booking_reference = $1`,
      [reference]
    );
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const result = await pool.query(
      `SELECT b.*, f.airline, f.flight_number, f.from_airport, f.to_airport, 
              f.departure_time, f.arrival_time, f.base_price
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       WHERE b.user_id = $1
       ORDER BY b.created_at DESC`,
      [userId]
    );
    return result.rows;
  }

  static async updateStatus(id, status) {
    const result = await pool.query(
      'UPDATE bookings SET booking_status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  }

  static async addAddOns(bookingId, addOns) {
    const result = await pool.query(
      `INSERT INTO booking_addons (id, booking_id, addon_type, quantity, price, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING *`,
      [uuidv4(), bookingId, addOns.type, addOns.quantity, addOns.price]
    );
    return result.rows[0];
  }
}

module.exports = Booking;
