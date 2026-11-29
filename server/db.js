const { Pool } = require('pg');
require('dotenv').config();

// Create PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/anuradha_dental_db',
  connectionTimeoutMillis: 2000,
  idleTimeoutMillis: 30000,
});

let isPostgresConnected = false;

// Test connection
pool.connect((err, client, release) => {
  if (err) {
    console.log('ℹ️ PostgreSQL server is not currently reachable on localhost:5432.');
    console.log('⚡ Running Express in High-Performance Hybrid Mode (persisting to file store + memory).');
    isPostgresConnected = false;
  } else {
    isPostgresConnected = true;
    console.log('✅ Connected successfully to PostgreSQL database:', process.env.PGDATABASE || 'anuradha_dental_db');
    release();
  }
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
  getIsConnected: () => isPostgresConnected,
};
