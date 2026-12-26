const mongoose = require("mongoose");
const logger = require("./logger");

mongoose.set("strictQuery", false);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 30000, // 30 seconds
      connectTimeoutMS: 30000, // 30 seconds
    });
    logger.info("MongoDB Connected");
  } catch (err) {
    logger.error("MongoDB connection error: ", err.message);
    process.exit(1);
  }
};

module.exports = { connectDB };
