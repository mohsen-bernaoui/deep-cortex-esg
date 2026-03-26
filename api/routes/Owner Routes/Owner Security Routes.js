const express = require("express");
const router = express.Router();
const OwnerSecurityController = require("../../controllers/Owner Controllers/OwnerSecurityController");

router.put("/change-owner-password", OwnerSecurityController.changeOwnerPassword);
router.put("/enable-disable-2fa", OwnerSecurityController.enableDisable2FA);
router.get("/get-2fa-status", OwnerSecurityController.get2FAStatus);
router.get("/get-security-logs", OwnerSecurityController.getSecurityLogs);
router.delete("/delete-profile", OwnerSecurityController.deleteProfile);
router.post("/initiate-password-reset", OwnerSecurityController.initiatePasswordReset);
router.post("/verify-owner-email", OwnerSecurityController.verifyOwnerEmail);
router.post("/verify-2fa-code", OwnerSecurityController.verify2FACode);

module.exports = router;
