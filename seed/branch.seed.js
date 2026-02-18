const mongoose = require("mongoose");
const Branch = require("../models/Branch.js"); // adjust path if needed
require("dotenv").config();

const seedBranches = async () => {
  try {
    // Connect to MongoDB (no options needed in Mongoose 7+)
    await mongoose.connect(process.env.DATABASE_URL);

    // Check if branches already exist
    const existingBranches = await Branch.countDocuments();
    if (existingBranches > 0) {
      console.log("Branches already exist. Skipping seeding.");
      process.exit(0);
    }

    // Insert seed data
    await Branch.insertMany([
      {
        name: "Central Branch",
        location: "Nairobi",
        code: "CB001",
        cashLimit: 500000,
        currentCashBalance: 200000,
        isActive: true,
      },
      {
        name: "West Side Branch",
        location: "Kisumu",
        code: "WB002",
        cashLimit: 300000,
        currentCashBalance: 150000,
        isActive: true,
      },
      {
        name: "East Side Branch",
        location: "Mombasa",
        code: "EB003",
        cashLimit: 400000,
        currentCashBalance: 100000,
        isActive: true,
      },
    ]);

    console.log("Branches seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedBranches();
