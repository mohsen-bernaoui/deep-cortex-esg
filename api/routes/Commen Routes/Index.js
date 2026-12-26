const { allow } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
const { checkToken } = require("../../middlewares/authMiddleware");
const authRoutes = require("./Authentication Routes");
const validationRoutes = require("./Validation Routes");

router.use("/auth", authRoutes);
router.use("/validation", checkToken, allow(), validationRoutes);

module.exports = router;
