const mongoose = require('mongoose');
const Admin = require('../models/adminModel');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/adminStore')
  .then(async () => {
    const hashed = await bcrypt.hash('superadmin123', 10);
    await Admin.updateOne(
      { email: 'superadmin@gmail.com' },
      { name: 'Super Admin', email: 'superadmin@gmail.com', password: hashed, role: 'superadmin' },
      { upsert: true }
    );
    console.log(' Super Admin Created');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));