const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Payment {
  static async create(paymentData) {
    const { booking_id, amount, payment_method, transaction_id, payment_status } = paymentData;

    const result = await pool.query(
      `INSERT INTO payments (id, booking_id, amount, payment_method, transaction_id, payment_status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())
       RETURNING *`,
      [uuidv4(), booking_id, amount, payment_method, transaction_id, payment_status]
    );

    return result.rows[0];
  }

  static async findByBookingId(bookingId) {
    const result = await pool.query(
      'SELECT * FROM payments WHERE booking_id = $1 ORDER BY created_at DESC LIMIT 1',
      [bookingId]
    );
    return result.rows[0];
  }

  static async updateStatus(id, status) {
    const result = await pool.query(
      'UPDATE payments SET payment_status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  }
}

module.exports = Payment;
