const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", employeeId: "ownEmployee" });
const PromotionController = require("../../controllers/Employee Controllers/PromotionController");

router.post(
  "/requestPromotion/:employeeId/:companyId",
  PromotionController.requestPromotion
);
router.get(
  "/status/:employeeId/:companyId",
  PromotionController.viewPromotionStatus
);
router.delete(
  "/cancelPromotionRequest/:employeeId/:companyId",
  PromotionController.cancelPromotionRequest
);
module.exports = router;
