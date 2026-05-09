const { Pool } = require('pg');
const path = require('path');
const fs = require('fs');

// Load .env.local if it exists (for local development), otherwise use .env
const envFile = fs.existsSync(path.resolve(__dirname, '../../.env.local'))
  ? '../../.env.local'
  : '../../.env';
require('dotenv').config({ path: path.resolve(__dirname, envFile) });

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'travel_portal_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});
console.log(`Connected to PostgreSQL database: ${process.env.DB_PASSWORD || 'travel_portal_db'}`);
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

module.exports = pool;
