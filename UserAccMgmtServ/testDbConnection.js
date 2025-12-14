require('dotenv').config();
const { Pool } = require('pg');

console.log('Testing PostgreSQL Connection...\n');
console.log('Configuration:');
console.log(`  Host: ${process.env.DB_HOST || 'not set'}`);
console.log(`  User: ${process.env.DB_USER || 'not set'}`);
console.log(`  Database: ${process.env.DB_NAME || 'not set'}`);
console.log(`  Password: ${process.env.DB_PASSWORD ? '***' + process.env.DB_PASSWORD.slice(-2) : 'not set'}`);
console.log(`  Port: 5432\n`);

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
});

// Test connection
pool.query('SELECT NOW() as current_time, current_database() as database_name, current_user as user_name', (err, res) => {
  if (err) {
    console.error('❌ Connection Failed!\n');
    console.error('Error:', err.message);
    console.error('\nTroubleshooting:');
    console.error('1. Check if PostgreSQL is running');
    console.error('2. Verify credentials in .env file');
    console.error('3. Make sure the database exists');
    console.error('4. Check if password is correct');
    console.error('\nSee SETUP_DATABASE.md for detailed instructions.');
    process.exit(1);
  } else {
    console.log('✅ Connection Successful!\n');
    console.log('Database Info:');
    console.log('  Current Time:', res.rows[0].current_time);
    console.log('  Database:', res.rows[0].database_name);
    console.log('  User:', res.rows[0].user_name);
    console.log('\n✅ Your database connection is working correctly!');
    pool.end();
  }
});

