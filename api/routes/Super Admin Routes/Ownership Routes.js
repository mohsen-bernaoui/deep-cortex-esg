const express = require("express");
const router = express.Router();
const OwnershipController = require("../../controllers/Super Admin Controllers/OwnershipController");

router.post(
  "/overrideOwnershipRemoval",
  OwnershipController.overrideOwnershipRemoval
);
router.post(
  "/promoteEmployeeToOwner",
  OwnershipController.promoteEmployeeToOwner
);
router.post("/transferOwnership", OwnershipController.transferOwnership);
router.post("/removeOwner", OwnershipController.removeOwner);
router.get("/getOwnershipDetails", OwnershipController.getOwnershipDetails);
router.get("/getAllOwners", OwnershipController.getAllOwners);

module.exports = router;
