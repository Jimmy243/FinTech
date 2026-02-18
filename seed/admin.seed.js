const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/User.js");
const Role = require("../models/Role.js");

require("dotenv").config();

const seedSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);

    // Check if a SuperAdmin already exists
    const superAdminRole = await Role.findOne({ name: "Super Admin" });
    if (!superAdminRole) {
      throw new Error("Super Admin role not found. Seed roles first.");
    }

    const existingAdmin = await User.findOne({ role: superAdminRole._id });
    if (existingAdmin) {
      console.log("Super Admin already exists. Aborting.");
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash("Admin2121@@", 10);

    await User.create({
      username: "Superadmin",
      email: "admin@fintech.com",
      passwordHash,
      role: superAdminRole._id,
      isActive: true
    });

    console.log("Super Admin created successfully");
    console.log("Email: admin@fintech.com");
    console.log("Password: Admin2121@@");

    process.exit(0);
  } catch (error) {
    console.error("Failed to create Super Admin:", error.message);
    process.exit(1);
  }
};

seedSuperAdmin();
