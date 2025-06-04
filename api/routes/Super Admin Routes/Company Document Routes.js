const express = require("express");
const router = express.Router();
const CompanyDocumentController = require("../../controllers/Super Admin Controllers/ComapnyDocumentController");

// Document management routes
router.patch(
  "/documents/:documentId/validate",
  CompanyDocumentController.validateDocument
);
router.patch(
  "/documents/:documentId/approve",
  CompanyDocumentController.approveDocument
);
router.patch(
  "/documents/:documentId/reject",
  CompanyDocumentController.rejectDocument
);
router.patch(
  "/documents/:documentId/archive",
  CompanyDocumentController.archiveDocument
);
router.patch(
  "/documents/:documentId/restore",
  CompanyDocumentController.restoreDocument
);
router.delete(
  "/documents/:documentId",
  CompanyDocumentController.deleteDocument
);
router.get(
  "/documents/:documentId",
  CompanyDocumentController.getDocumentDetails
);
router.get("/documents", CompanyDocumentController.getAllDocuments);
router.put(
  "/documents/:documentId",
  CompanyDocumentController.updateDocumentDetails
);

module.exports = router;
