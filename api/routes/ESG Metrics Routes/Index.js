const CompanyRoutes = require("./Company Routes");
const express = require("express");
const router = express.Router();

router.use("/companies", CompanyRoutes);

module.exports = router;
