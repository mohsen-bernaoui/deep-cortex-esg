const { allow } = require("../../middlewares/access");
const CompanyRoutes = require("./Company Routes");
const RagRoutes = require("./Rag Routes");
const express = require("express");
const router = express.Router();
const { checkToken } = require("../../middlewares/authMiddleware");

router.use(checkToken);
router.use(allow());
router.use("/companies", CompanyRoutes);
router.use("/rag", RagRoutes);

module.exports = router;
