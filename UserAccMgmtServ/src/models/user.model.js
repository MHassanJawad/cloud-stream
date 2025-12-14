const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');

/**
 * Create a new user in the database
 * @param {string} email - User email
 * @param {string} passwordHash - Hashed password
 * @param {string} role - User role (default: 'user')
 * @returns {Promise<Object>} Created user object
 */
async function createUser(email, passwordHash, role = 'user') {
  const id = uuidv4();
  const createdAt = new Date();
  
  const result = await pool.query(
    'INSERT INTO users (id, email, password_hash, role, created_at) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, role, created_at',
    [id, email, passwordHash, role, createdAt]
  );
  
  return result.rows[0];
}

/**
 * Find a user by email
 * @param {string} email - User email
 * @returns {Promise<Object|null>} User object or null if not found
 */
async function findUserByEmail(email) {
  const result = await pool.query(
    'SELECT id, email, password_hash, role, created_at FROM users WHERE email = $1',
    [email]
  );
  
  return result.rows[0] || null;
}

/**
 * Find a user by ID
 * @param {string} userId - User UUID
 * @returns {Promise<Object|null>} User object or null if not found
 */
async function findUserById(userId) {
  const result = await pool.query(
    'SELECT id, email, role, created_at FROM users WHERE id = $1',
    [userId]
  );
  
  return result.rows[0] || null;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};

