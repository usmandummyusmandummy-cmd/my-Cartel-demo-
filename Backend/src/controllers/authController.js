import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create new user (password will be hashed by pre-save middleware)
    const user = await User.create({
      name,
      email,
      password
    });

    // Generate token
    const token = generateToken(user._id);

    // Return response without password
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        },
        token
      }
    });
  } catch (error) {
    console.error('🔥 REGISTRATION ERROR:');
    console.error('Timestamp:', new Date().toISOString());
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    console.error('Request Body:', req.body);
    console.error('--- End of Registration Error ---');
    
    // Handle duplicate email error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        errorType: 'DuplicateEmailError',
        message: 'User already exists with this email',
        field: 'email',
        value: req.body.email,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      return res.status(400).json({
        success: false,
        errorType: 'ValidationError',
        message: 'Validation failed',
        errors,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
    
    // Handle bcrypt errors
    if (error.name === 'BcryptError') {
      return res.status(500).json({
        success: false,
        errorType: 'PasswordHashingError',
        message: 'Error processing password',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
    
    // Generic server error
    res.status(500).json({
      success: false,
      errorType: error.name || 'RegistrationError',
      message: error.message || 'Server error during registration',
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user and include password for comparison
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Compare password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(user._id);

    // Return response without password
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        },
        token
      }
    });
  } catch (error) {
    console.error('🔥 LOGIN ERROR:');
    console.error('Timestamp:', new Date().toISOString());
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    console.error('Request Body:', { email: req.body.email, password: '[HIDDEN]' });
    console.error('--- End of Login Error ---');
    
    // Handle bcrypt errors
    if (error.name === 'BcryptError') {
      return res.status(500).json({
        success: false,
        errorType: 'PasswordComparisonError',
        message: 'Error verifying password',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
    
    // Generic server error
    res.status(500).json({
      success: false,
      errorType: error.name || 'LoginError',
      message: error.message || 'Server error during login',
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};
