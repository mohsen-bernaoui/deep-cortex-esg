const express = require("express");
const router = express.Router();
const PromotionController = require("../../controllers/Pending User Controllers/PromotionController");

router.get("/viewPromotionStatus", PromotionController.viewPromotionStatus);

module.exports = router;
