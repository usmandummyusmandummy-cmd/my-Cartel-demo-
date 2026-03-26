// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private (requires authentication)
export const getUserProfile = async (req, res) => {
  try {
    // User is already attached to req by the auth middleware
    const user = req.user;

    res.status(200).json({
      success: true,
      message: 'User profile retrieved successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt
        }
      }
    });
  } catch (error) {
    console.error('🔥 GET PROFILE ERROR:');
    console.error('Timestamp:', new Date().toISOString());
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    console.error('User ID:', req.user ? req.user._id : 'Unknown');
    console.error('--- End of Get Profile Error ---');
    
    res.status(500).json({
      success: false,
      errorType: error.name || 'GetProfileError',
      message: error.message || 'Server error while fetching profile',
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// @desc    Add/Create new user
// @route   POST /api/users/add
// @access  Public
export const addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password'
      });
    }

    // For now, just return the data (we'll add actual user creation later)
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        user: {
          name,
          email,
          createdAt: new Date()
        }
      }
    });
  } catch (error) {
    console.error('Add user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating user',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private (requires authentication)
export const updateUserProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = req.user;

    // Update user fields
    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          updatedAt: user.updatedAt
        }
      }
    });
  } catch (error) {
    console.error('🔥 UPDATE PROFILE ERROR:');
    console.error('Timestamp:', new Date().toISOString());
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    console.error('User ID:', req.user ? req.user._id : 'Unknown');
    console.error('Request Body:', req.body);
    console.error('--- End of Update Profile Error ---');
    
    res.status(500).json({
      success: false,
      errorType: error.name || 'UpdateProfileError',
      message: error.message || 'Server error while updating profile',
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};
