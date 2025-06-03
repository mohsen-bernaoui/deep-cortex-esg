const CompanyRoutes = require("./Company Routes");
const RagRoutes = require("./Rag Routes");
const express = require("express");
const router = express.Router();

router.use("/companies", CompanyRoutes);
router.use("/rag", RagRoutes);

module.exports = router;
