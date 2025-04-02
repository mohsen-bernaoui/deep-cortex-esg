const multer = require("multer");
const ESGDocumentController = require("../../controllers/Owner Controllers/ESGDocumentController");
const express = require("express");
const router = express.Router();
const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + "-" + file.originalname);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.post(
  "/uploadESGDocument",
  upload.single("files"),
  ESGDocumentController.uploadESGDocument
);

router.post("/updateESGDocument", ESGDocumentController.updateESGDocument);
router.get(
  "/getESGDocumentStatus",
  ESGDocumentController.getESGDocumentStatus
);
router.get("/viewESGDocument", ESGDocumentController.viewESGDocument);
router.get("/listESGDocuments/:companyId", ESGDocumentController.listESGDocuments);
router.post("/deleteESGDocument", ESGDocumentController.deleteESGDocument);

router.post("/downloadESGDocument", ESGDocumentController.downloadESGDocument);

module.exports = router;
