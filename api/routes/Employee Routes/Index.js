const { allow } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
const { checkToken } = require("../../middlewares/authMiddleware");

const EmployeeRoutes = require("./Employee Routes");
const EmployeeSecurityRoutes = require("./Employee Security Routes");
const LeaveRoutes = require("./Leave Routes");
const promotionRoutes = require("./Promotion Routes");
const UserRoutes = require("./User Routes");
const OwnerRoutes = require("./Owner Routes");
const CompanyRoutes = require("./Company Routes");

router.use(checkToken);
router.use(allow("employee"));
router.use("/Employee", EmployeeRoutes);
router.use("/Employee Security", EmployeeSecurityRoutes);
router.use("/Leave", LeaveRoutes);
router.use("/Promotion", promotionRoutes);
router.use("/User", UserRoutes);
router.use("/Owner", OwnerRoutes);
router.use("/Company", CompanyRoutes);

module.exports = router;
