// Creates an admin user in MongoDB if none exists
require('dotenv').config();
const connectMongo = require('../config/mongo');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

async function run(){
  await connectMongo();
  const count = await Admin.countDocuments();
  if (count === 0){
    const hash = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'Password123!', 8);
    await Admin.create({email: process.env.ADMIN_EMAIL || 'admin@oohokay.com', password: hash, name: 'Admin User'});
    console.log('Seeded admin user:', process.env.ADMIN_EMAIL || 'admin@oohokay.com');
  } else {
    console.log('Admin user exists, skipping');
  }
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1) });
