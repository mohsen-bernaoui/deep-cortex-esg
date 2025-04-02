const VerificationDocumentController = require("../../controllers/Owner Controllers/VerificationDocumentController");
const express = require("express");
const router = express.Router();

router.post(
  "/uploadCompanyDocument/:companyId/:uploadedBy",
  VerificationDocumentController.uploadCompanyDocument
);
router.post(
  "/getCompanyDocumentStatus/:companyId/:documentId",
  VerificationDocumentController.getCompanyDocumentStatus
);
router.post(
  "/viewCompanyDocumentDetail/:companyId/:documentId",
  VerificationDocumentController.viewCompanyDocumentDetail
);
router.post(
  "/listCompanyDocuments/:companyId",
  VerificationDocumentController.listCompanyDocuments
);
router.post(
  "/deleteCompanyDocument/:companyId/:documentId",
  VerificationDocumentController.deleteCompanyDocument
);
router.put(
  "/updateDocumentUrlAndResetValidation/:companyId/:documentId",
  VerificationDocumentController.updateDocumentUrlAndResetValidation
);
router.put(
  "/updateCompanyDocumentDetail/:companyId/:documentId",
  VerificationDocumentController.updateCompanyDocumentDetail
);
router.post(
  "/downloadCompanyDocument/:companyId/:documentId",
  VerificationDocumentController.downloadCompanyDocument
);

module.exports = router;
