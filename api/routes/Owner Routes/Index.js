const VerificationDocumentRoutes = require("./Verifications Document Routes");
const CompanyRoutes = require("./Company Routes");
const EmployeeLeaveRoutes = require("./Employee Leave Routes");
const EmployeeRoutes = require("./Employee Routes");
const ESGDocumentRoutes = require("./ESG Document Routes");
const OnwerSecurityRoutes = require("./Owner Security Routes");
const OwnershipRoutes = require("./Ownership Routes");
const UserRoutes = require("./User Routes");
const PromptionRoutes = require("./Promotion Routes");
const MetricsRoutes = require("./Metrics Routes");
const OwnerSettingsRoutes = require("./Owner Settings Routes");

const express = require("express");
const router = express.Router();

router.use("/CompanyDocument", VerificationDocumentRoutes);
router.use("/Company", CompanyRoutes);
router.use("/Employee Leave", EmployeeLeaveRoutes);
router.use("/Employee", EmployeeRoutes);
router.use("/ESGDocument", ESGDocumentRoutes);
router.use("/Owner Security", OnwerSecurityRoutes);
router.use("/Ownership", OwnershipRoutes);
router.use("/User", UserRoutes);
router.use("/Promotion", PromptionRoutes);
router.use("/metrics", MetricsRoutes);
router.use("/owner-settings", OwnerSettingsRoutes);

module.exports = router;
