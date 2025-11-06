// src/controllers/carController.js
const prisma = require('../lib/prisma');

const getCars = async (req, res) => {
  const { make, model, minPrice, maxPrice, year, isPremium } = req.query;
  
  // Check premium status
  let isUserPremium = false;
  if (req.userId) {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      include: { subscription: true }
    });
    isUserPremium = user?.subscription?.status === 'active' && 
                   new Date(user.subscription.endDate) > new Date();
  }

  const where = {};
  
  if (make) where.make = { contains: make, mode: 'insensitive' };
  if (model) where.model = { contains: model, mode: 'insensitive' };
  if (minPrice) where.price = { ...where.price, gte: parseFloat(minPrice) };
  if (maxPrice) where.price = { ...where.price, lte: parseFloat(maxPrice) };
  if (year) where.year = parseInt(year);

  // Only premium users see premium cars
  if (isPremium === 'true') {
    if (isUserPremium) {
      where.isPremium = true;
    } else {
      return res.status(403).json({ error: 'Premium access required' });
    }
  }

  try {
    const cars = await prisma.car.findMany({
      where,
      include: { images: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
};

module.exports = { getCars };