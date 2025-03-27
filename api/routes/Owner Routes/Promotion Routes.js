const express = require("express");
const router = express.Router();
const PromotionController = require("../../controllers/Owner Controllers/PromotionController");

router.post(
  "/handlePromotionRequest",
  PromotionController.handlePromotionRequest
);
router.get("/viewPromotionRequest", PromotionController.viewPromotionRequest);
router.get(
  "/viewPromotionRequestList",
  PromotionController.viewPromotionRequestList
);
router.get("/viewPromotionStatus", PromotionController.viewPromotionStatus);

module.exports = router;
