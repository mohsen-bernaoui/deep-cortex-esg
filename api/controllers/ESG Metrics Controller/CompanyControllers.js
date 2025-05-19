const { runManualUpdate } = require("../../services/cron/esgMetricsJob");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
} = require("../../models/ESG Metrics");

const healthCheck = (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
};

const syncESGData = async (req, res) => {
  try {
    const result = await runManualUpdate();
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getESGMetrics = async (req, res) => {
  try {
    const metrics = await ESGMetrics.find()
      .sort({ year: -1, quarter: -1 })
      .limit(10);
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getESGMetricById = async (req, res) => {
  try {
    const metric = await ESGMetrics.findById(req.params.id)
      .populate("environment_metrics")
      .populate("social_metrics")
      .populate("governance_metrics");
    res.json(metric);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getCategoryMetrics = async (req, res) => {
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
};
module.exports = {
  healthCheck,
  syncESGData,
  getESGMetrics,
  getESGMetricById,
  getCategoryMetrics,
};
