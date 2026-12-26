const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", requestId: "companyRequest" });
const PromotionController = require("../../controllers/Owner Controllers/PromotionController");

// REST routes matching frontend hooks (base: /owner/promotion-requests)
router.get("/:companyId", PromotionController.viewPromotionRequestList);
router.get("/request/:requestId", PromotionController.viewPromotionRequest);
router.post("/:requestId/approve", PromotionController.approvePromotionRequest);
router.post("/:requestId/reject", PromotionController.rejectPromotionRequest);

module.exports = router;
