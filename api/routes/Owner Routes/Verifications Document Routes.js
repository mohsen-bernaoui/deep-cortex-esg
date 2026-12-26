const { protect, checkInput } = require("../../middlewares/access");
const VerificationDocumentController = require("../../controllers/Owner Controllers/VerificationDocumentController");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", documentId: "companyDocument", uploadedBy: "self" });
const multer = require("multer");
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

// REST routes matching frontend hooks
router.get("/listCompanyDocuments/:companyId", VerificationDocumentController.listCompanyDocuments);
router.get("/document/:documentId", VerificationDocumentController.viewCompanyDocumentDetail);
router.post("/upload", upload.single("files"), checkInput, VerificationDocumentController.uploadCompanyDocument);
router.put("/:documentId", VerificationDocumentController.updateCompanyDocumentDetail);
router.delete("/deleteCompanyDocument/:companyId/:documentId", VerificationDocumentController.deleteCompanyDocument);

// Legacy routes
router.post("/uploadCompanyDocument/:companyId/:uploadedBy", upload.single("files"), checkInput, VerificationDocumentController.uploadCompanyDocument);
router.post("/getCompanyDocumentStatus/:companyId/:documentId", VerificationDocumentController.getCompanyDocumentStatus);
router.get("/viewCompanyDocumentDetail/:companyId/:documentId", VerificationDocumentController.viewCompanyDocumentDetail);
router.put("/updateDocumentUrlAndResetValidation/:companyId/:documentId", VerificationDocumentController.updateDocumentUrlAndResetValidation);
router.put("/updateCompanyDocumentDetail/:companyId/:documentId", VerificationDocumentController.updateCompanyDocumentDetail);
router.post("/downloadCompanyDocument/:companyId/:documentId", VerificationDocumentController.downloadCompanyDocument);

module.exports = router;
