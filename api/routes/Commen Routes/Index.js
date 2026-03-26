const express = require("express");
const router = express.Router();
const { checkToken } = require("../../middlewares/authMiddleware");
const authRoutes = require("./Authentication Routes");
const validationRoutes = require("./Validation Routes");

router.use("/auth", authRoutes);
router.use("/validation", checkToken, validationRoutes);

module.exports = router;
