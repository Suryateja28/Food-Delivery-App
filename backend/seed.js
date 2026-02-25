const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zomatopro';

async function seed() {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Create admin user
    const adminEmail = 'admin@zomatopro.com';
    const existing = await User.findOne({ email: adminEmail });
    if (existing) {
        console.log('Admin user already exists');
    } else {
        const hashed = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'Admin',
            email: adminEmail,
            password: hashed,
            role: 'admin'
        });
        console.log('Admin user created: admin@zomatopro.com / admin123');
    }

    await mongoose.disconnect();
    console.log('Done');
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
