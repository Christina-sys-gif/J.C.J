// src/middleware/auth.js
const jwt = require('jsonwebtoken');
const prisma = require('../lib/prisma');

const authenticate = (req, res, next) => {
  const token = req.cookies.token;
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

const requirePremium = async (req, res, next) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    include: { subscription: true }
  });

  if (!user) {
    return res.status(403).json({ error: 'User not found' });
  }

  const hasAccess = user.userType === 'admin' || 
                   (user.userType === 'premium' && 
                    user.subscription?.status === 'active' && 
                    new Date(user.subscription.endDate) > new Date());

  if (!hasAccess) {
    return res.status(403).json({ error: 'Premium or admin access required' });
  }
  
  next();
};

module.exports = { authenticate, requirePremium };