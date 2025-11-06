const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get unread count
const getUnreadCount = async (req, res) => {
  const count = await prisma.notification.count({
    where: { userId: req.userId, read: false }
  });
  res.json({ count });
};

// Get all notifications
const getNotifications = async (req, res) => {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: 'desc' },
    take: 10
  });
  res.json(notifications);
};

// Mark as read
const markAsRead = async (req, res) => {
  await prisma.notification.update({
    where: { id: req.params.id },
    data: { read: true } // ✅ Added `data:`
  });
  res.json({ success: true });
};

// Trigger notification (internal use)
const createNotification = async (userId, title, message) => {
  return await prisma.notification.create({
    data: { userId, title, message } // ✅ Added `data:`
  });
};

module.exports = {
  getUnreadCount,
  getNotifications,
  markAsRead,
  createNotification
};