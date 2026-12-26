const { protect, checkInput } = require("../../middlewares/access");
const multer = require("multer");
const ESGDocumentController = require("../../controllers/Owner Controllers/ESGDocumentController");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member" });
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
  checkInput,
  ESGDocumentController.uploadESGDocument
);

// Legacy action-based routes (kept for backwards compat)
router.post("/updateESGDocument", ESGDocumentController.updateESGDocument);
router.post("/deleteESGDocument", ESGDocumentController.deleteESGDocument);
router.post("/downloadESGDocument", ESGDocumentController.downloadESGDocument);

router.get("/getESGDocumentStatus", ESGDocumentController.getESGDocumentStatus);
router.get("/listESGDocuments/:companyId", ESGDocumentController.listESGDocuments);

// REST routes matching frontend hooks
router.get("/viewESGDocument/:documentId", ESGDocumentController.viewESGDocument);
router.put("/:documentId", ESGDocumentController.updateESGDocument);
router.delete("/:documentId", ESGDocumentController.deleteESGDocument);

module.exports = router;
