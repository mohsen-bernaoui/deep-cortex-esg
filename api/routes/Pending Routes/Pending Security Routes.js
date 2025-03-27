const express = require("express");
const router = express.Router();
const PendingSecurityController = require("../../controllers/Pending User Controllers/PendingSecurityController");

router.post(
  "/initiatePasswordReset",
  PendingSecurityController.initiatePasswordReset
);
router.post("/verifyUserEmail", PendingSecurityController.verifyUserEmail);
router.post(
  "/changeUserPassword",
  PendingSecurityController.changeUserPassword
);
router.post("/enableDisable2FA", PendingSecurityController.enableDisable2FA);
router.post("/verify2FACode", PendingSecurityController.verify2FACode);
router.get("/get2FAStatus", PendingSecurityController.get2FAStatus);
router.get("/getSecurityLogs", PendingSecurityController.getSecurityLogs);
router.delete("/deleteProfile", PendingSecurityController.deleteProfile);

module.exports = router;
