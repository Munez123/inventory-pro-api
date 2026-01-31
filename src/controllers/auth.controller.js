const asyncHandler = require('../middleware/async.middleware');
const authService = require('../services/auth.service');

// @desc    Register user
// @route   POST /api/v1/auth/register
// @access  Public
exports.register = asyncHandler(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  // 1. Create user through service
  const user = await authService.registerUser({
    name,
    email,
    password,
    role,
  });

  // 2. Generate token using the method we wrote in the Model
  const token = user.getSignedJwtToken();

  res.status(201).json({
    success: true,
    token,
  });
});

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // 1. Validate email & password
  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password' });
  }

  // 2. Check for user
  const user = await authService.findUserByEmail(email);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 3. Check if password matches
  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 4. Create token
  const token = user.getSignedJwtToken();

  res.status(200).json({
    success: true,
    token,
  });
});