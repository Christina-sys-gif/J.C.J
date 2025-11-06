// src/controllers/chatController.js
const prisma = require('../lib/prisma');

// Save message to DB
const saveMessage = async (senderId, message, isBot = false) => {
  return await prisma.chatMessage.create({data:
     {
      senderId: isBot ? null : senderId,
      message,
      isBot
    }
  });
};

// Get last 50 messages
const getChatHistory = async (req, res) => {
  try {
    const messages = await prisma.chatMessage.findMany({
      take: 50,
      orderBy: { createdAt: 'asc' },
      include: { sender: { select: { firstName: true, lastName: true, userType: true } } }
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load chat history' });
  }
};

module.exports = { saveMessage, getChatHistory };