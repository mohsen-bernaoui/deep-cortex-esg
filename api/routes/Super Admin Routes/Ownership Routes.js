const express = require("express");
const router = express.Router();
const OwnershipController = require("../../controllers/Super Admin Controllers/OwnershipController");

// Ownership management routes
router.patch(
  "/owners/:ownerId/override-removal",
  OwnershipController.overrideOwnershipRemoval
);
router.post(
  "/employees/:employeeId/promote-to-owner",
  OwnershipController.promoteEmployeeToOwner
);
router.patch(
  "/owners/:fromOwnerId/transfer-to/:toOwnerId",
  OwnershipController.transferOwnership
);
router.patch("/owners/:ownerId/remove", OwnershipController.removeOwner);
router.get("/owners/:ownerId", OwnershipController.getOwnershipDetails);
router.get("/owners", OwnershipController.getAllOwners);
router.post(
  "/owners/:ownerId/demote-to-employee",
  OwnershipController.demoteOwner
);

module.exports = router;
