const express = require("express");
const router = express.Router();

const CompanyDocumentRoutes = require("./Company Document Routes");
const EsgDocumentRoutes = require("./Esg Document Routes");
const CompanyRoutes = require("./Company Routes");
const EmployeeRoutes = require("./Employee Routes");
const OwnershipRoutes = require("./Ownership Routes");
const UserRoutes = require("./User Routes");
const VerificationRoutes = require("./Verification Routes");
const SuperadminRoutes = require("./Superadmin Routes");

router.use("/companyDocument", CompanyDocumentRoutes);
router.use("/esgDocument", EsgDocumentRoutes);
router.use("/company", CompanyRoutes);
router.use("/employee", EmployeeRoutes);
router.use("/ownership", OwnershipRoutes);
router.use("/user", UserRoutes);
router.use("/verification", VerificationRoutes);
router.use("/superadmin", SuperadminRoutes);

module.exports = router;
