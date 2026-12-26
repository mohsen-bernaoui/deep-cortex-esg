const express = require("express");
const router = express.Router();
const EsgDocumentController = require("../../controllers/Super Admin Controllers/EsgDocumentController");

// ESG Document routes
router.patch(
  "/:documentType/documents/:documentId/validate",
  EsgDocumentController.validateDocument
);
router.patch(
  "/:documentType/documents/:documentId/approve",
  EsgDocumentController.approveDocument
);
router.patch(
  "/:documentType/documents/:documentId/reject",
  EsgDocumentController.rejectDocument
);
router.patch(
  "/:documentType/documents/:documentId/archive",
  EsgDocumentController.archiveDocument
);
router.patch(
  "/:documentType/documents/:documentId/restore",
  EsgDocumentController.restoreDocument
);
router.delete(
  "/:documentType/documents/:documentId",
  EsgDocumentController.deleteDocument
);
router.get(
  "/:documentType/documents/:documentId",
  EsgDocumentController.getDocumentDetails
);
router.get("/:documentType/documents", EsgDocumentController.getAllDocuments);
router.put(
  "/:documentType/documents/:documentId",
  EsgDocumentController.updateDocumentDetails
);

// ESG Summary route
router.get(
  "/companies/:companyId/summary",
  EsgDocumentController.getEsgSummary
);

module.exports = router;
