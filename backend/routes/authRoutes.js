const express = require('express');
const router = express.Router();
const {
	registerUser,
	loginUser,
	getMe,
	getUsers,
	updateUserRole,
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

// POST /api/auth/register  – create a new account
router.post('/register', registerUser);

// POST /api/auth/login     – login and receive a JWT
router.post('/login', loginUser);

// GET  /api/auth/me        – get the logged-in user's profile (protected)
router.get('/me', protect, getMe);

// GET  /api/auth/users          – list users (admin only)
router.get('/users', protect, authorize('admin'), getUsers);

// PATCH /api/auth/users/:id/role – promote/demote user (admin only)
router.patch('/users/:id/role', protect, authorize('admin'), updateUserRole);

module.exports = router;
