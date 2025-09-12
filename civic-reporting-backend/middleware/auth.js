const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  // Check if the token is in the header and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({ success: false, msg: 'Not authorized to access this route' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to the request object
    req.user = await User.findById(decoded.id);

    // --- FIX: Add a check to ensure the user still exists in the database ---
    if (!req.user) {
        return res.status(401).json({ success: false, msg: 'User not found, not authorized' });
    }
    // --- END FIX ---

    next(); // Proceed to the next function in the chain
  } catch (err) {
    return res.status(401).json({ success: false, msg: 'Not authorized to access this route' });
  }
};

// Grant access to specific roles (UNCHANGED)
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, msg: `User role '${req.user.role}' is not authorized to access this route` });
    }
    next();
  };
};