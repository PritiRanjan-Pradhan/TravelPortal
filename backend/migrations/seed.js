const pool = require('../src/config/database');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');

    // Insert sample flights
    const flights = [
      {
        id: uuidv4(),
        airline: 'Air India',
        flight_number: 'AI101',
        from_airport: 'DEL',
        to_airport: 'BOM',
        departure_time: new Date(Date.now() + 86400000), // Tomorrow
        arrival_time: new Date(Date.now() + 90000000),
        base_price: 5500,
        available_seats: 180,
        aircraft_type: 'Boeing 737',
      },
      {
        id: uuidv4(),
        airline: 'Air India',
        flight_number: 'AI202',
        from_airport: 'BOM',
        to_airport: 'BLR',
        departure_time: new Date(Date.now() + 172800000), // Day after tomorrow
        arrival_time: new Date(Date.now() + 176400000),
        base_price: 4200,
        available_seats: 150,
        aircraft_type: 'Airbus A320',
      },
      {
        id: uuidv4(),
        airline: 'Indigo',
        flight_number: 'IND45',
        from_airport: 'DEL',
        to_airport: 'BLR',
        departure_time: new Date(Date.now() + 259200000), // 3 days from now
        arrival_time: new Date(Date.now() + 262800000),
        base_price: 4800,
        available_seats: 200,
        aircraft_type: 'Airbus A321',
      },
    ];

    for (const flight of flights) {
      await pool.query(
        `INSERT INTO flights (id, airline, flight_number, from_airport, to_airport, departure_time, arrival_time, base_price, available_seats, aircraft_type, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
         ON CONFLICT (flight_number) DO NOTHING`,
        [
          flight.id,
          flight.airline,
          flight.flight_number,
          flight.from_airport,
          flight.to_airport,
          flight.departure_time,
          flight.arrival_time,
          flight.base_price,
          flight.available_seats,
          flight.aircraft_type,
        ]
      );
    }
    console.log('✅ Sample flights inserted');

    // Insert sample admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await pool.query(
      `INSERT INTO users (id, email, password_hash, first_name, last_name, phone, role, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       ON CONFLICT (email) DO NOTHING`,
      [uuidv4(), 'admin@travelportal.com', adminPassword, 'Admin', 'User', '9000000000', 'admin']
    );
    console.log('✅ Admin user inserted');

    // Insert sample customer
    const customerPassword = await bcrypt.hash('customer123', 10);
    await pool.query(
      `INSERT INTO users (id, email, password_hash, first_name, last_name, phone, role, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       ON CONFLICT (email) DO NOTHING`,
      [uuidv4(), 'customer@example.com', customerPassword, 'John', 'Doe', '9876543210', 'customer']
    );
    console.log('✅ Sample customer inserted');

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seedDatabase();
