const express = require("express");
const router = express.Router();
const OwnerSecurityController = require("../../controllers/Owner Controllers/OwnerSecurityController");

router.post(
  "/initiatePasswordReset",
  OwnerSecurityController.initiatePasswordReset
);
router.post("/verifyOwnerEmail", OwnerSecurityController.verifyOwnerEmail);
router.post(
  "/changeOwnerPassword",
  OwnerSecurityController.changeOwnerPassword
);
router.post(
  "/requestOwnershipTransfer",
  OwnerSecurityController.requestOwnershipTransfer
);
router.post("/enableDisable2FA", OwnerSecurityController.enableDisable2FA);
router.post("/verify2FACode", OwnerSecurityController.verify2FACode);
router.get("/get2FAStatus", OwnerSecurityController.get2FAStatus);
router.get("/getSecurityLogs", OwnerSecurityController.getSecurityLogs);
router.delete("/deleteProfile", OwnerSecurityController.deleteProfile);

module.exports = router;
