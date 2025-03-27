const express = require("express");
const router = express.Router();
const authRoutes = require("./Authentication Routes");
const validationRoutes = require("./Validation Routes");

router.use("/auth", authRoutes);
router.use("/validation", validationRoutes);

module.exports = router;
