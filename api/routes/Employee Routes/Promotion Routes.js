const express = require("express");
const router = express.Router();
const PromotionController = require("../../controllers/Employee Controllers/PromotionController");
router.post("/requestPromotion", PromotionController.requestPromotion);
router.get("/viewPromotionStatus", PromotionController.viewPromotionStatus);
router.post(
  "/cancelPromotionRequest",
  PromotionController.cancelPromotionRequest
);
module.exports = router;
