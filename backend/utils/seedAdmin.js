import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

// Load environment variables
dotenv.config();

/**
 * Seed script to create superadmin user
 */
const seedAdmin = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@eventease.com' });

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists with email: admin@eventease.com');
      console.log('   Skipping seed...');
      await mongoose.connection.close();
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin@123', salt);

    // Create superadmin user
    const admin = await User.create({
      name: 'Super Admin',
      email: 'admin@eventease.com',
      password: hashedPassword,
      role: 'superadmin',
    });

    console.log('✅ Superadmin user created successfully!');
    console.log('📧 Email: admin@eventease.com');
    console.log('🔑 Password: Admin@123');
    console.log('👤 Role: superadmin');
    console.log('🆔 ID:', admin._id);

    // Close connection
    await mongoose.connection.close();
    console.log('🔌 MongoDB connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Run seed script
seedAdmin();


