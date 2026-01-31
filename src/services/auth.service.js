const User = require('../models/User');

/**
 * @desc    Register a new user
 * @param   {Object} userData 
 * @returns {Object} user
 */
exports.registerUser = async (userData) => {
  return await User.create(userData);
};

/**
 * @desc    Find user by email and include password
 * @param   {String} email 
 */
exports.findUserByEmail = async (email) => {
  return await User.findOne({ email }).select('+password');
};