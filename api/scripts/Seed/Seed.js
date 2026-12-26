require("dotenv").config();
const mongoose = require("mongoose");

const seedSuperadmin = require("./seedSuperadmin");
const { connectDB } = require("../../config/db");

const runSeed = async () => {
  try {
    await connectDB();
    await seedSuperadmin();
    await mongoose.disconnect();
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
};

runSeed();
