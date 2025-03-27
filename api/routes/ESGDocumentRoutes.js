const express = require("express");
const multer = require("multer");
const esgDocumentController = require("../controllers/EsgDocumentController");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
});

router.post(
  "/:uploadedBy/:subcategory/:subcategoryDoc",
  upload.array("files", 10),
  esgDocumentController.uploadESGDocument
);

router.get(
  "/company/:companyId/:userId",
  esgDocumentController.getESGDocumentsByCompany
);

router.delete(
  "/:documentId/:userId/:category/:subCategory",
  esgDocumentController.deleteESGDocument
);

router.get("/", esgDocumentController.getAllEsgDocuments);

router.get("/stats/:companyId?", esgDocumentController.getEsgDocumentsStats);

router.put(
  "/status/:documentId/:userId",
  esgDocumentController.updateEsgDocumentStatus
);
router.put(
  "/description/:documentId",
  esgDocumentController.updateEsgDocumentDescription
);
module.exports = router;
