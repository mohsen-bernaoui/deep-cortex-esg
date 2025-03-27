const express = require("express");
const multer = require("multer");
const documentController = require("../controllers/documentController");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 1024 * 1024 * 1024 },
});

router.post(
  "/:uploadedBy",
  upload.array("files", 10),
  documentController.uploadDocuments
);
router.get(
  "/company/:CompanyId/:UserId",
  documentController.getDocumentsByCompany
);
router.delete(
  "/SuperAdmin/:DocumentId/:UserId",
  documentController.deleteDocumentSuperAdmin
);
router.delete(
  "Owner/:DocumentId/:UserId",
  documentController.deleteDocumentOwner
);
router.get("/download/:DocumentId", documentController.downloadDocument);
module.exports = router;
