const express = require("express");
const router = express.Router();
const OwnershipController = require("../../controllers/Owner Controllers/OwnershipController");

router.post("/transferOwnership", OwnershipController.transferOwnership);
router.post("/removeOwner", OwnershipController.removeOwner);
router.post(
  "/requestOwnershipTransfer",
  OwnershipController.requestOwnershipTransfer
);

module.exports = router;
