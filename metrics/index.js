require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const esgRoutes = require("./routes/esgRoutes");
const { scheduleMetricsUpdate } = require("./services/cron/esgMetricsJob");

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB()
  .then(() => {
    // Start scheduled jobs
    scheduleMetricsUpdate();

    // Routes
    app.use("/api/esg", esgRoutes);

    // Error handling middleware
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ error: "Internal Server Error" });
    });

    // Start server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("Shutting down gracefully...");
  process.exit(0);
});
