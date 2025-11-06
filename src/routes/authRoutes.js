// src/routes/authRoutes.js
const express = require('express');
const { register, login, logout, getProfile} = require('../controllers/authController');

const router = express.Router();

const { authenticate } = require('../middleware/auth');

// backend/src/routes/authRoutes.js
router.get('/me', authenticate, getProfile);

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

module.exports = router;