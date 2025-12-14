const jwt = require('jsonwebtoken');

/**
 * JWT Authentication Middleware
 * Reads Authorization header in Bearer format, verifies JWT, and attaches decoded payload to req.user
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Extract token from "Bearer <token>"

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    // Attach decoded payload to request object
    req.user = decoded;
    next();
  });
}

module.exports = { authenticateToken };

