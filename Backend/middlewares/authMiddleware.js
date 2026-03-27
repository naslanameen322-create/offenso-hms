import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import logger from '../config/logger.js';

// 🔐 Protect Routes (check login)
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from DB (exclude password)
      req.user = await User.findById(decoded.id).select('-password');

      logger.info({
        event: 'AUTH_SUCCESS',
        userId: req.user.uniqueId
      });

      next();
    } catch (error) {
      logger.warn({
        event: 'AUTH_FAILED',
        error: error.message
      });

      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    logger.warn({
      event: 'NO_TOKEN'
    });

    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// 🔐 Role-based access control
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      logger.warn({
        event: 'ROLE_DENIED',
        required: roles,
        userRole: req.user.role
      });

      return res.status(403).json({ message: 'Access denied' });
    }

    next();
  };
};