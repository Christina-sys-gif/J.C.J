// server/src/middleware/adminAuth.js
const jwt = require('jsonwebtoken');
const prisma = require('../lib/prisma');

const requireAdmin = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Authentication required' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ 
      where: { id: decoded.userId }
    });

    if (!user || user.userType !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    req.userId = user.id;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

module.exports = { requireAdmin };