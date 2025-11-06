// server/src/routes/adminRoutes.js
const express = require('express');
const { requireAdmin } = require('../middleware/adminAuth');
const prisma = require('../lib/prisma');

const router = express.Router();

// Get user stats
router.get('/stats/users', requireAdmin, async (req, res) => {
  try {
    const total = await prisma.user.count();
    const premium = await prisma.user.count({ 
      where: { userType: 'premium' } 
    });
    res.json({ total, premium });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Get car stats
router.get('/stats/cars', requireAdmin, async (req, res) => {
  const total = await prisma.car.count();
  res.json({ total });
});

// Get message stats
router.get('/stats/messages', requireAdmin, async (req, res) => {
  const total = await prisma.chatMessage.count();
  res.json({ total });
});

module.exports = router;