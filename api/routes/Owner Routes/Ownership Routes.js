const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member" });
const OwnershipController = require("../../controllers/Owner Controllers/OwnershipController");

router.get("/getOwnerList/:companyId", OwnershipController.getOwnerList);
router.post("/transferOwnership", OwnershipController.transferOwnership);
router.post("/removeOwner", OwnershipController.removeOwner);
router.post(
  "/requestOwnershipTransfer",
  OwnershipController.requestOwnershipTransfer
);

module.exports = router;
