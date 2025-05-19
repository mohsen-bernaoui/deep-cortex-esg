require("dotenv").config();
const express = require("express");
const database = require("./config/database");
const esgMetricsJob = require("./services/cron/esgMetricsJob");
const modelMetricsService = require("./services/api/modelMetricsService");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
} = require("./models");

// Create Express app
const app = express();
app.use(express.json());

// Define port
const PORT = process.env.PORT || 3000;

// Connect to database
database
  .connect()
  .then(() => {
    console.log("Database connection established");

    // Start ESG metrics cron job
    esgMetricsJob.start();

    // API Routes

    // Health check endpoint
    app.get("/api/health", (req, res) => {
      res.status(200).json({ status: "ok", timestamp: new Date() });
    });

    // Manual trigger endpoint for ESG metrics job
    app.post("/api/esg/sync", async (req, res) => {
      try {
        await esgMetricsJob.runNow();
        res
          .status(200)
          .json({
            status: "success",
            message: "ESG metrics synchronization completed",
          });
      } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
      }
    });

    // Get ESG metrics
    app.get("/api/esg/metrics", async (req, res) => {
      try {
        const { company, year, quarter } = req.query;

        const query = {};
        if (company) query.company = company;
        if (year) query.year = parseInt(year);
        if (quarter) query.quarter = parseInt(quarter);

        const metrics = await ESGMetrics.find(query)
          .sort({ year: -1, quarter: -1 })
          .limit(10);

        res.status(200).json(metrics);
      } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
      }
    });

    // Get detailed ESG metrics with model references
    app.get("/api/esg/metrics/:id", async (req, res) => {
      try {
        const { id } = req.params;

        const metrics = await ESGMetrics.findById(id)
          .populate("environment_metrics")
          .populate("social_metrics")
          .populate("governance_metrics");

        if (!metrics) {
          return res
            .status(404)
            .json({ status: "error", message: "ESG metrics not found" });
        }

        res.status(200).json(metrics);
      } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
      }
    });

    // Get model metrics by category
    app.get("/api/:category/metrics", async (req, res) => {
      try {
        const { category } = req.params;
        const { model_path, target_name } = req.query;

        let Model;
        switch (category) {
          case "environment":
            Model = EnvironmentModelMetrics;
            break;
          case "social":
            Model = SocialModelMetrics;
            break;
          case "governance":
            Model = GovernanceModelMetrics;
            break;
          default:
            return res
              .status(400)
              .json({ status: "error", message: "Invalid category" });
        }

        const query = {};
        if (model_path) query.model_path = model_path;
        if (target_name) query.target_name = target_name;

        const metrics = await Model.find(query).limit(100);

        res.status(200).json(metrics);
      } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
      }
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start application:", error.message);
    process.exit(1);
  });

// Process events
process.on("SIGINT", async () => {
  console.log("Received SIGINT signal. Shutting down gracefully...");
  try {
    await database.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error during shutdown:", error.message);
    process.exit(1);
  }
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Promise rejection:", reason);
  process.exit(1);
});
