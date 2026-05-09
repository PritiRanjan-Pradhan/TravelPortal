const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const { asyncHandler } = require('../middlewares/errorHandler');
const { generateJWT } = require('../utils/jwt');

// Register user
exports.registerUser = asyncHandler(async (req, res) => {
  const { email, password, first_name, last_name, phone } = req.body;

  if (!email || !password || !first_name || !last_name) {
    throw new ApiError('Missing required fields', 400);
  }

  // Check if user already exists
  const existingUser = await User.findByEmail(email);
  if (existingUser) {
    throw new ApiError('Email already registered', 409);
  }

  // Create user
  const user = await User.create({
    email,
    password,
    first_name,
    last_name,
    phone,
  });

  // Generate JWT token
  const token = generateJWT({ id: user.id, email: user.email });

  res.status(201).json(new ApiResponse(201, { user, token }, 'User registered successfully'));
});

// Login user
exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError('Email and password are required', 400);
  }

  // Find user
  const user = await User.findByEmail(email);
  if (!user) {
    throw new ApiError('Invalid email or password', 401);
  }

  // Verify password
  const isPasswordValid = await User.verifyPassword(user, password);
  if (!isPasswordValid) {
    throw new ApiError('Invalid email or password', 401);
  }

  // Generate JWT token
  const token = generateJWT({ id: user.id, email: user.email });

  res.json(new ApiResponse(200, { user, token }, 'Login successful'));
});

// Get current user
exports.getCurrentUser = asyncHandler(async (req, res) => {
  const user_id = req.user?.id;

  const user = await User.findById(user_id);
  if (!user) {
    throw new ApiError('User not found', 404);
  }

  res.json(new ApiResponse(200, user, 'User details retrieved successfully'));
});
