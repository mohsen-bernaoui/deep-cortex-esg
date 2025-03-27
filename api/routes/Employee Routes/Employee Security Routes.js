const express = require("express");
const router = express.Router();
const EmployeeSecurityController = require("../../controllers/Employee Controllers/EmployeeSecurityController");

router.post(
  "/initiatePasswordReset",
  EmployeeSecurityController.initiatePasswordReset
);
router.post(
  "/verifyEmployeeEmail",
  EmployeeSecurityController.verifyEmployeeEmail
);
router.post(
  "/changeEmployeePassword",
  EmployeeSecurityController.changeEmployeePassword
);
router.post("/enableDisable2FA", EmployeeSecurityController.enableDisable2FA);
router.post("/verify2FACode", EmployeeSecurityController.verify2FACode);
router.get("/get2FAStatus", EmployeeSecurityController.get2FAStatus);
router.get("/getSecurityLogs", EmployeeSecurityController.getSecurityLogs);
router.delete("/deleteProfile", EmployeeSecurityController.deleteProfile);

module.exports = router;
