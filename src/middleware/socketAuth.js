// src/middleware/socketAuth.js
const jwt = require('jsonwebtoken');
const prisma = require('../lib/prisma');

const socketAuth = async (socket, next) => {
  try {
    // Get token from query or handshake auth
    const token = socket.handshake.auth?.token || 
                  socket.handshake.headers?.cookie?.split('token=')[1]?.split(';')[0];

    if (!token) return next(new Error('Authentication required'));

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });

    if (!user) return next(new Error('User not found'));

    socket.userId = user.id;
    socket.user = user;
    next();
  } catch (err) {
    next(new Error('Invalid token'));
  }
};

module.exports = socketAuth;