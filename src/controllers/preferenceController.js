// backend/src/controllers/preferenceController.js
const prisma = require('../lib/prisma');

// Get current user's preferences
const getPreferences = async (req, res) => {
  try {
    const preference = await prisma.userPreference.findUnique({
      where: { userId: req.userId }
    });

    res.json(preference || { language: 'en' });
  } catch (err) {
    console.error('Get preferences error:', err);
    res.status(500).json({ error: 'Failed to load preferences' });
  }
};

// Update user's language preference
const updatePreferences = async (req, res) => {
  const { language } = req.body;

  // Validate language
  const allowedLanguages = ['en', 'fr', 'es'];
  if (!allowedLanguages.includes(language)) {
    return res.status(400).json({ error: 'Invalid language. Use: en, fr, or es' });
  }

  try {
    const preference = await prisma.userPreference.upsert({
      where: { userId: req.userId },
      update: { language },
      create: { userId: req.userId, language }
    });

    res.json(preference);
  } catch (err) {
    console.error('Update preferences error:', err);
    res.status(500).json({ error: 'Failed to update preferences' });
  }
};

module.exports = { getPreferences, updatePreferences };