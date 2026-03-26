const { runManualUpdate } = require("../../services/cron/esgMetricsJob");
const {
  EnvironmentModelMetrics,
  SocialModelMetrics,
  GovernanceModelMetrics,
  ESGMetrics,
} = require("../../models/ESG Metrics");

const syncESGData = async (req, res) => {
  try {
    const result = await runManualUpdate();
    res.json({ success: true, ESGMetric: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getESGMetrics = async (req, res) => {
  try {
    const companyId = req.query.companyId || req.User?.company;
    const query = companyId
      ? { company: Array.isArray(companyId) ? { $in: companyId } : companyId }
      : {};
    const metrics = await ESGMetrics.find(query)
      .sort({ year: -1, quarter: -1 })
      .limit(10);
    res.json({ success: true, ESGMetric: metrics });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getESGMetricById = async (req, res) => {
  try {
    const metric = await ESGMetrics.findById(req.params.id);
    const environmentMetrics = await EnvironmentModelMetrics.find({
      _id: { $in: metric.environment_metrics },
    });
    const socialMetrics = await SocialModelMetrics.find({
      _id: { $in: metric.social_metrics },
    });
    const governanceMetrics = await GovernanceModelMetrics.find({
      _id: { $in: metric.governance_metrics },
    });
    res.json({
      success: true,
      ESGMetric: metric,
      EnvironmentMetrics: environmentMetrics,
      SocialMetrics: socialMetrics,
      GovernanceMetrics: governanceMetrics,
    });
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
  syncESGData,
  getESGMetrics,
  getESGMetricById,
  getCategoryMetrics,
};
