const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Flight {
  static async findAll(filters = {}) {
    let query = 'SELECT * FROM flights WHERE 1=1';
    const params = [];

    if (filters.from_airport) {
      params.push(filters.from_airport);
      query += ` AND from_airport = $${params.length}`;
    }
    if (filters.to_airport) {
      params.push(filters.to_airport);
      query += ` AND to_airport = $${params.length}`;
    }
    if (filters.departure_date) {
      params.push(filters.departure_date);
      query += ` AND DATE(departure_time) = $${params.length}`;
    }

    query += ' ORDER BY departure_time ASC';

    const result = await pool.query(query, params);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query('SELECT * FROM flights WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async create(flightData) {
    const { airline, flight_number, from_airport, to_airport, departure_time, arrival_time, base_price, available_seats } = flightData;
    
    const result = await pool.query(
      `INSERT INTO flights (id, airline, flight_number, from_airport, to_airport, departure_time, arrival_time, base_price, available_seats, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
       RETURNING *`,
      [uuidv4(), airline, flight_number, from_airport, to_airport, departure_time, arrival_time, base_price, available_seats]
    );
    
    return result.rows[0];
  }

  static async updateAvailableSeats(flightId, seats) {
    const result = await pool.query(
      'UPDATE flights SET available_seats = available_seats - $1 WHERE id = $2 RETURNING *',
      [seats, flightId]
    );
    return result.rows[0];
  }
}

module.exports = Flight;
