const VerificationDocumentController = require("../../controllers/Owner Controllers/VerificationDocumentController");
const express = require("express");
const router = express.Router();

router.post(
  "/uploadCompanyDocument",
  VerificationDocumentController.uploadCompanyDocument
);
router.post(
  "/getCompanyDocumentStatus",
  VerificationDocumentController.getCompanyDocumentStatus
);
router.post(
  "/viewCompanyDocumentDetail",
  VerificationDocumentController.viewCompanyDocumentDetail
);
router.post(
  "/listCompanyDocuments",
  VerificationDocumentController.listCompanyDocuments
);
router.post(
  "/deleteCompanyDocument",
  VerificationDocumentController.deleteCompanyDocument
);
router.put(
  "/updateDocumentUrlAndResetValidation",
  VerificationDocumentController.updateDocumentUrlAndResetValidation
);
router.put(
  "/updateCompanyDocumentDetail",
  VerificationDocumentController.updateCompanyDocumentDetail
);
router.post(
  "/downloadCompanyDocument",
  VerificationDocumentController.downloadCompanyDocument
);

module.exports = router;
