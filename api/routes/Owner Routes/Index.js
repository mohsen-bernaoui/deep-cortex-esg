const { allow } = require("../../middlewares/access");
const VerificationDocumentRoutes = require("./Verifications Document Routes");
const CompanyRoutes = require("./Company Routes");
const EmployeeLeaveRoutes = require("./Employee Leave Routes");
const EmployeeRoutes = require("./Employee Routes");
const ESGDocumentRoutes = require("./ESG Document Routes");
const OnwerSecurityRoutes = require("./Owner Security Routes");
const OwnershipRoutes = require("./Ownership Routes");
const UserRoutes = require("./User Routes");
const PromotionRoutes = require("./Promotion Routes");
const MetricsRoutes = require("./Metrics Routes");
const OwnerSettingsRoutes = require("./Owner Settings Routes");
const PermissionsRoutes = require("./Permissions Routes");
const { checkToken } = require("../../middlewares/authMiddleware");

const express = require("express");
const router = express.Router();

router.use(checkToken);
router.use(allow("owner"));

router.use("/CompanyDocument", VerificationDocumentRoutes);
router.use("/Company", CompanyRoutes);
router.use("/employee-leave", EmployeeLeaveRoutes);   // was "/Employee Leave" (space broke URLs)
router.use("/Employee", EmployeeRoutes);
router.use("/ESGDocument", ESGDocumentRoutes);
router.use("/owner-security", OnwerSecurityRoutes);
router.use("/Ownership", OwnershipRoutes);
router.use("/User", UserRoutes);
router.use("/promotion-requests", PromotionRoutes);   // was "/Promotion" — matches frontend hooks
router.use("/metrics", MetricsRoutes);
router.use("/owner-settings", OwnerSettingsRoutes);
router.use("/permissions", PermissionsRoutes);

module.exports = router;
