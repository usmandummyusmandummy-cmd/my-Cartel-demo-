import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import { getUserProfile, updateUserProfile, addUser } from '../controllers/userController.js';

const router = express.Router();

// @desc    Add/Create new user (public endpoint)
// @route   POST /api/users/add
// @access  Public
router.post('/add', addUser);

// All other user routes are protected and require authentication
router.use(protect);

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', getUserProfile);

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', updateUserProfile);

export default router;
