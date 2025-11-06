// src/routes/carRoutes.js
const express = require('express');
const { getCars } = require('../controllers/carController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', getCars); // Public endpoint (premium logic inside)

module.exports = router;