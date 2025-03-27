const express = require("express");
const router = express.Router();
const VerificationController = require("../../controllers/Super Admin Controllers/VerificationController");

router.post(
  "/verifyCompanyAndDocuments",
  VerificationController.verifyCompanyAndDocuments
);
router.post("/rejectVerification", VerificationController.rejectVerification);

module.exports = router;
