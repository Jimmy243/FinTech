const mongoose = require('mongoose');
const Role = require("../models/Role.js");

require('dotenv').config();

const seedRoles = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);

    const existingRoles = await Role.countDocuments();
    if (existingRoles > 0) {
      console.log("Roles already exist. Skipping seeding.");
      process.exit(0);
    }

    await Role.insertMany([
      {
        name: "Super Admin",
        permissions: [
          "createUser",
          "viewUser",
          "createRole",
          "createLoan",
          "approveLoan",
          "disburseLoan",
          "viewReports"
        ]
      },
      {
        name: "Loan Officer",
        permissions: ["createLoan", "viewUser"]
      },
      {
        name: "Teller",
        permissions: ["disburseLoan", "collectRepayment"]
      }
    ]);

    console.log("Roles seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedRoles();


















// import Role from "../models/Role.js";

// await Role.insertMany([
//   {
//     name: "Super Admin",
//     permissions: [
//       "createUser",
//       "viewUser",
//       "createRole",
//       "createLoan",
//       "approveLoan",
//       "disburseLoan",
//       "viewReports"
//     ]
//   },
//   {
//     name: "Loan Officer",
//     permissions: ["createLoan", "viewUser"]
//   },
//   {
//     name: "Teller",
//     permissions: ["disburseLoan", "collectRepayment"]
//   }
// ]);
