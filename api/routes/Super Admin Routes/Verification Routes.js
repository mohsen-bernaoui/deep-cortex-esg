const express = require("express");
const router = express.Router();
const VerificationController = require("../../controllers/Super Admin Controllers/VerificationController");

// Verification routes
router.patch(
  "/companies/:companyId/verify",
  VerificationController.verifyCompanyAndDocuments
);
router.patch(
  "/companies/:companyId/reject-verification",
  VerificationController.rejectVerification
);
router.get(
  "/companies/:companyId/verification-status",
  VerificationController.getVerificationStatus
);

module.exports = router;
