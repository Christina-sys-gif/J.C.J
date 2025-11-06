const express = require('express');
const { authenticate } = require('../middleware/auth');
const { getUnreadCount, getNotifications, markAsRead } = require('../controllers/notificationController');

const router = express.Router();

router.get('/count', authenticate, getUnreadCount);
router.get('/', authenticate, getNotifications);
router.patch('/:id/read', authenticate, markAsRead);

module.exports = router;