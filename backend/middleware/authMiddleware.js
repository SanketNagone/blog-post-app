const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protect middleware – verifies the JWT from the Authorization header.
 * Attaches the authenticated user object to req.user.
 * Usage: add `protect` to any route that requires authentication.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Expect: Authorization: Bearer <token>
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401);
      throw new Error('Not authorized – no token provided');
    }

    // Verify signature and expiry
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user to the request (exclude the password field)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized – user no longer exists');
    }

    next();
  } catch (error) {
    // jwt.verify throws specific errors we want to surface clearly
    if (error.name === 'JsonWebTokenError') {
      res.status(401);
      return next(new Error('Not authorized – invalid token'));
    }
    if (error.name === 'TokenExpiredError') {
      res.status(401);
      return next(new Error('Not authorized – token has expired'));
    }
    next(error);
  }
};

/**
 * Authorize middleware – restricts access to specific roles.
 * Must be used AFTER the protect middleware.
 * Usage: authorize('admin') or authorize('admin', 'user')
 *
 * @param {...string} roles - Allowed roles
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      res.status(403);
      return next(
        new Error(`Role '${req.user.role}' is not authorized to access this route`)
      );
    }
    next();
  };
};

module.exports = { protect, authorize };
