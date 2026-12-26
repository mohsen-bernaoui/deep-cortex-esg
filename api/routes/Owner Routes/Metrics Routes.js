const express = require("express");
const router = express.Router();
const MetricsController = require("../../controllers/Owner Controllers/MetricsController");

router.get("/:companyId/export", MetricsController.exportCompanyMetrics);
router.get("/:companyId", MetricsController.getCompanyMetrics);

module.exports = router;
