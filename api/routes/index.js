const express = require("express");
const router = express.Router();

const CommmenRoutes = require("./Commen Routes/Index");
const EmployeeRoutes = require("./Employee Routes/Index");
const OwnerRoutes = require("./Owner Routes/Index");
const PendingRoutes = require("./Pending Routes/Index");
const SuperAdminRoutes = require("./Super Admin Routes/Index");
const ESGMetricsRoutes = require("./ESG Metrics Routes/Index");

router.get("/", (req, res) => {
  res.json({ status: "ok", message: "DeepCortex API is running" });
});

router.use("/commen", CommmenRoutes);
router.use("/employee", EmployeeRoutes);
router.use("/owner", OwnerRoutes);
router.use("/pending", PendingRoutes);
router.use("/superadmin", SuperAdminRoutes);
router.use("/esgmetrics", ESGMetricsRoutes);

module.exports = router;
