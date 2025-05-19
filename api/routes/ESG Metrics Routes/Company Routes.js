const express = require("express");
const router = express.Router();
const {
  healthCheck,
  syncESGData,
  getESGMetrics,
  getESGMetricById,
  getCategoryMetrics,
} = require("../../controllers/ESG Metrics Controller/CompanyControllers");

router.get("/health", healthCheck);
router.post("/sync", syncESGData);
router.get("/metrics", getESGMetrics);
router.get("/metrics/:id", getESGMetricById);
router.get("/:category/metrics", getCategoryMetrics);

module.exports = router;
