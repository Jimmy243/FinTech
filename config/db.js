const mongoose = require("mongoose");
require("dotenv").config();

const fintechDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL, {
    
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1); // Stop the server if DB connection fails
  }
};

module.exports = fintechDB;
