const express = require("express");
const router = express.Router();

// const authRoutes = require("./authRoutes");
// const userRoutes = require("./UserRoutes");
// const companyRoutes = require("./CompanyRoutes");
// const documentRoutes = require("./documentRoutes");
// const esgDocumentRoutes = require("./ESGDocumentRoutes");

// router.use("/auth", authRoutes);
// router.use("/user", userRoutes);
// router.use("/company", companyRoutes);
// router.use("/documents", documentRoutes);
// router.use("/esgdocuments", esgDocumentRoutes);

const CommmenRoutes = require("./Commen Routes/Index");
const EmployeeRoutes = require("./Employee Routes/Index");
const OwnerRoutes = require("./Owner Routes/Index");
const PendingRoutes = require("./Pending Routes/Index");
const SuperAdminRoutes = require("./Super Admin Routes/Index");

router.use("/commen", CommmenRoutes);
router.use("/employee", EmployeeRoutes);
router.use("/owner", OwnerRoutes);
router.use("/pending", PendingRoutes);
router.use("/superadmin", SuperAdminRoutes);

module.exports = router;
