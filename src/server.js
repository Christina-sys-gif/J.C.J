// src/server.js (UPDATED)
const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { PrismaClient } = require('@prisma/client');
const notificationRoutes = require('./routes/notificationRoutes');
require('dotenv').config();

//Preference Languages
const preferenceRoutes = require('./routes/preferenceRoutes');

// Import chat
const { saveMessage } = require('./controllers/chatController');
const { getBotResponse } = require('./utils/chatbot');
const socketAuth = require('./middleware/socketAuth');

const app = express();
const server = http.createServer(app);

// ✅ CORRECT: Initialize Socket.IO v4+
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'https://admin.socket.io'],
    credentials: true
  }
});

/*// ✅ Apply Admin UI AFTER io is created
const { instrument } = require('@socket.io/admin-ui');
io.use(instrument({
  auth: false,
  mode: 'development'
}));*/


const prisma = new PrismaClient();

// Middleware
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));

// Routes
const authRoutes = require('./routes/authRoutes');
const carRoutes = require('./routes/carRoutes');
const { getChatHistory } = require('./controllers/chatController');
const adminRoutes = require('./routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/user/preferences', preferenceRoutes);
app.get('/api/chat/history', getChatHistory);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);

// Socket.IO connection
io.use(socketAuth); // Apply auth middleware

io.on('connection', (socket) => {
  console.log(`🟢 User connected: ${socket.userId}`);

  // Join a general "support" room (optional)
  socket.join('support-room');

  // Listen for new messages
  socket.on('send-message', async (data) => {
    const { message } = data;

    if (!message.trim()) return;

    // Save user message
    const userMsg = await saveMessage(socket.userId, message, false);
    
    // Broadcast to all clients (including sender)
    io.to('support-room').emit('receive-message', {
      ...userMsg,
      sender: socket.user
    });

    // ➕ ADD NOTIFICATION LOGIC HERE
  const { createNotification } = require('./controllers/notificationController');
  const admins = await prisma.user.findMany({ where: { userType: 'admin' } });
  for (const admin of admins) {
    await createNotification(
      admin.id, 
      'New Chat Message', 
      `${socket.user?.firstName || 'User'} sent a message.`
    );
  }

    // Simulate bot reply after 1 second
    setTimeout(async () => {
      const botReply = getBotResponse(message);
      const botMsg = await saveMessage(null, botReply, true);
      
      io.to('support-room').emit('receive-message', {
        ...botMsg,
        sender: { firstName: 'DealerBot', userType: 'bot' }
      });
    }, 1000);
  });

  socket.on('disconnect', () => {
    console.log(`🔴 User disconnected: ${socket.userId}`);
  });
});

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Car Dealership API + Chat is running!' });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📊 Socket.IO Admin: http://localhost:${PORT}/admin`);
});