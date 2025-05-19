const CompanyRoutes = require("./CompanyRoutes");
const express = require("express");
const router = express.Router();

router.use("/companies", CompanyRoutes);

module.exports = router;
