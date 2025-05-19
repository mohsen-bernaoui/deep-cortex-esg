require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const {
  scheduleMetricsUpdate,
  runManualUpdate,
} = require("./services/cron/esgMetricsJob");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
} = require("./models");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Connect to DB and start server
connectDB()
  .then(() => {
    // Start scheduled job
    scheduleMetricsUpdate();

    // API Routes
    app.get("/api/health", (req, res) => {
      res.json({ status: "ok", timestamp: new Date() });
    });

    app.post("/api/esg/sync", async (req, res) => {
      try {
        const result = await runManualUpdate();
        res.json({ success: true, result });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

    app.get("/api/esg/metrics", async (req, res) => {
      try {
        const metrics = await ESGMetrics.find()
          .sort({ year: -1, quarter: -1 })
          .limit(10);
        res.json(metrics);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

    app.get("/api/esg/metrics/:id", async (req, res) => {
      try {
        const metric = await ESGMetrics.findById(req.params.id)
          .populate("environment_metrics")
          .populate("social_metrics")
          .populate("governance_metrics");
        res.json(metric);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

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
            return res.status(400).json({ error: "Invalid category" });
        }

        const query = {};
        if (model_path) query.model_path = model_path;
        if (target_name) query.target_name = target_name;

        const metrics = await Model.find(query).limit(100);
        res.json(metrics);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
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
