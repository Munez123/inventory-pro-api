const jwt = require('jsonwebtoken');
const asyncHandler = require('./async.middleware');
const User = require('../models/User');

// Protect routes - Ensures the user is logged in
exports.protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check if token exists in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({ error: 'Not authorized to access this route' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Add user to the request object so controllers can use it
    req.user = await User.findById(decoded.id);

    next();
  } catch (err) {
    return res.status(401).json({ error: 'Not authorized' });
  }
});

// Role authorization - Restricts access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: `User role ${req.user.role} is not authorized to access this route`,
      });
    }
    next();
  };
};