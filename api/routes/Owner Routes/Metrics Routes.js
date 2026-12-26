const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member" });
const MetricsController = require("../../controllers/Owner Controllers/MetricsController");

router.get("/:companyId/export", MetricsController.exportCompanyMetrics);
router.get("/:companyId", MetricsController.getCompanyMetrics);

module.exports = router;
