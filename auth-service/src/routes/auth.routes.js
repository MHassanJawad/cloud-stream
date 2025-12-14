const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getCurrentUser } = require('../controllers/auth.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

// POST /auth/register - Register a new user
router.post('/register', registerUser);

// POST /auth/login - Login user
router.post('/login', loginUser);

// GET /auth/me - Get current user (protected route)
router.get('/me', authenticateToken, getCurrentUser);

module.exports = router;

