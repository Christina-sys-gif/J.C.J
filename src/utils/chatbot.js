// src/utils/chatbot.js
const getBotResponse = (message) => {
  const lower = message.toLowerCase();
  
  if (lower.includes('hello') || lower.includes('hi')) {
    return "Hello! 👋 How can I help you find your dream car?";
  }
  if (lower.includes('price') || lower.includes('cost')) {
    return "Our cars range from $15,000 to $150,000. Use our search to filter by budget!";
  }
  if (lower.includes('premium')) {
    return "Premium members get access to exclusive luxury vehicles and priority support!";
  }
  if (lower.includes('hours') || lower.includes('open')) {
    return "We're open Mon-Sat: 9AM–8PM, Sun: 10AM–6PM.";
  }
  return "I'm a car assistant! Ask me about prices, inventory, or premium access.";
};

module.exports = { getBotResponse };