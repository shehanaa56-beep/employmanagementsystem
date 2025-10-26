const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  const header = req.header('Authorization');
  if (!header) return res.status(401).json({ msg: 'No token, authorization denied' });

  const token = header.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // decoded contains id and role (we'll include them)
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// middleware factory to check role
const requireRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });
  if (req.user.role !== role) return res.status(403).json({ msg: 'Forbidden' });
  next();
};

module.exports = { auth, requireRole };
