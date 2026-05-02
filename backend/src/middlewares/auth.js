const { verifyJWT } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      throw new ApiError('No authentication token provided', 401);
    }

    const decoded = verifyJWT(token);
    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return next(new ApiError('Admin access required', 403));
  }
  next();
};

module.exports = {
  authMiddleware,
  adminMiddleware,
};
