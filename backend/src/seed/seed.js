
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Course = require('../models/Course');

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri);

  const adminEmail = 'admin@posspole.com';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      passwordHash: await bcrypt.hash('Admin@123', 10),
      role: 'admin'
    });
    console.log('Admin created: admin@posspole.com / Admin@123');
  } else {
    console.log('Admin already exists');
  }

  const titles = ['Data Structures', 'Operating Systems', 'Computer Networks', 'Databases', 'Algorithms'];
  for (const t of titles) {
    const ex = await Course.findOne({ title: t });
    if (!ex) await Course.create({ title: t, description: `${t} course` });
  }
  console.log('Courses ensured');

  await mongoose.disconnect();
  console.log('Seeding complete');
}

run().catch(e => { console.error(e); process.exit(1); });
