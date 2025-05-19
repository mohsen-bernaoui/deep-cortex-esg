const mongoose = require("mongoose");

/**
 * MongoDB database configuration
 */
class Database {
  constructor() {
    this.mongoURI =
      process.env.MONGO_URI || "mongodb://localhost:27017/esg_metrics";
    this.options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      autoIndex: true,
    };
  }

  /**
   * Connect to MongoDB
   */
  async connect() {
    try {
      await mongoose.connect(this.mongoURI, this.options);
      console.log("MongoDB connected successfully");

      // Add event listeners for connection issues
      mongoose.connection.on("error", (err) => {
        console.error("MongoDB connection error:", err);
      });

      mongoose.connection.on("disconnected", () => {
        console.warn("MongoDB disconnected. Attempting to reconnect...");
        setTimeout(() => this.connect(), 5000);
      });

      return mongoose.connection;
    } catch (error) {
      console.error("Failed to connect to MongoDB:", error.message);
      throw error;
    }
  }

  /**
   * Disconnect from MongoDB
   */
  async disconnect() {
    try {
      await mongoose.disconnect();
      console.log("MongoDB disconnected successfully");
    } catch (error) {
      console.error("Error disconnecting from MongoDB:", error.message);
      throw error;
    }
  }
}

module.exports = new Database();
