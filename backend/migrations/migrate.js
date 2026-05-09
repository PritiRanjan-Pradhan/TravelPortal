const pool = require('../src/config/database');

async function runMigrations() {
  try {
    console.log('🚀 Running database migrations...');
    console.log(`Using Password:: ${process.env.DB_PASSWORD || 'travel_portal_db'}`);
    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS     (
        id UUID PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        role VARCHAR(50) DEFAULT 'customer',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Users table created');

    // Create flights table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS flights (
        id UUID PRIMARY KEY,
        airline VARCHAR(255) NOT NULL,
        flight_number VARCHAR(50) NOT NULL UNIQUE,
        from_airport VARCHAR(10) NOT NULL,
        to_airport VARCHAR(10) NOT NULL,
        departure_time TIMESTAMP NOT NULL,
        arrival_time TIMESTAMP NOT NULL,
        base_price DECIMAL(10, 2) NOT NULL,
        available_seats INTEGER NOT NULL DEFAULT 180,
        duration INTEGER,
        aircraft_type VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_flights_route ON flights(from_airport, to_airport);
      CREATE INDEX IF NOT EXISTS idx_flights_departure ON flights(departure_time);
    `);
    console.log('✅ Flights table created');

    // Create bookings table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id UUID PRIMARY KEY,
        user_id UUID,
        flight_id UUID NOT NULL REFERENCES flights(id),
        booking_reference VARCHAR(50) UNIQUE NOT NULL,
        passenger_info JSONB NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        booking_status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      );
      CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
      CREATE INDEX IF NOT EXISTS idx_bookings_reference ON bookings(booking_reference);
    `);
    console.log('✅ Bookings table created');

    // Create booking addons table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS booking_addons (
        id UUID PRIMARY KEY,
        booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        addon_type VARCHAR(50) NOT NULL,
        quantity INTEGER DEFAULT 1,
        price DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_booking_addons_booking ON booking_addons(booking_id);
    `);
    console.log('✅ Booking addons table created');

    // Create payments table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id UUID PRIMARY KEY,
        booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        amount DECIMAL(10, 2) NOT NULL,
        payment_method VARCHAR(50) NOT NULL,
        transaction_id VARCHAR(255) UNIQUE,
        payment_status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_payments_booking ON payments(booking_id);
      CREATE INDEX IF NOT EXISTS idx_payments_transaction ON payments(transaction_id);
    `);
    console.log('✅ Payments table created');

    // Create admin markup table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_markups (
        id UUID PRIMARY KEY,
        markup_type VARCHAR(50) NOT NULL,
        base_percentage DECIMAL(5, 2) NOT NULL,
        fixed_amount DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Admin markups table created');

    console.log('✅ All migrations completed successfully!');
  } catch (error) {
    console.error('❌ Migration error:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();
