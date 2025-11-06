// server/scripts/createAdmin.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function createAdmin(email, password, firstName, lastName) {
  const hashed = await bcrypt.hash(password, 12);
  const admin = await prisma.user.create({
     data: {
      email,
      passwordHash: hashed,
      firstName,
      lastName,
      userType: 'admin'
    }
  });
  console.log('✅ Admin created:', admin.email);
}

// Run with: node scripts/createAdmin.js
createAdmin(
  'admin1@gmail.com', // email
  '123',       // password
  'admin',                // first name
  'user'               // last name
).catch(console.error)
  .finally(() => prisma.$disconnect());