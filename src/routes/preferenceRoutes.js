// backend/src/routes/preferenceRoutes.js
const express = require('express');
const { getPreferences, updatePreferences } = require('../controllers/preferenceController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Both routes require authentication
router.get('/', authenticate, getPreferences);
router.patch('/', authenticate, updatePreferences);

module.exports = router;