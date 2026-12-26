const { allow } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
const {
  syncESGData,
  getESGMetrics,
  getESGMetricById,
  getCategoryMetrics,
} = require("../../controllers/ESG Metrics Controller/CompanyControllers");

router.post("/sync", allow("superadmin"), syncESGData);
router.get("/metrics", getESGMetrics);
router.get("/metrics/:id", getESGMetricById);
router.get("/:category/metrics", getCategoryMetrics);

module.exports = router;
