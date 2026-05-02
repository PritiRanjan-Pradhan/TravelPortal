const jwt = require('jsonwebtoken');
const ApiError = require('./ApiError');

const verifyJWT = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    throw new ApiError('Invalid or expired token', 401);
  }
};

const generateJWT = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY || '7d',
  });
};

module.exports = {
  verifyJWT,
  generateJWT,
};
