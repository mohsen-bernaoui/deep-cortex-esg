const express = require("express");
const router = express.Router();

const CompanyRouter = require("./Company Routes");
const PromotionRouter = require("./Promotion Routes");
const SecurityRouter = require("./Pending Security Routes");
const UserRouter = require("./User Routes");
const PendingRouter = require("./Pending Routes");

router.use("/company", CompanyRouter);
router.use("/promotion", PromotionRouter);
router.use("/security", SecurityRouter);
router.use("/user", UserRouter);
router.use("/pending", PendingRouter);

module.exports = router;
