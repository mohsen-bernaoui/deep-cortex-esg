const ESGDocumentController = require("../../controllers/Owner Controllers/ESGDocumentController");
const express = require("express");
const router = express.Router();

router.post("/updateESGDocument", ESGDocumentController.updateESGDocument);
router.post(
  "/getESGDocumentStatus",
  ESGDocumentController.getESGDocumentStatus
);
router.post("/viewESGDocument", ESGDocumentController.viewESGDocument);
router.post("/listESGDocuments", ESGDocumentController.listESGDocuments);
router.post("/deleteESGDocument", ESGDocumentController.deleteESGDocument);
router.post("/uploadESGDocument", ESGDocumentController.uploadESGDocument);
router.post("/downloadESGDocument", ESGDocumentController.downloadESGDocument);

module.exports = router;
