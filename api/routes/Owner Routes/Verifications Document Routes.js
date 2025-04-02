const VerificationDocumentController = require("../../controllers/Owner Controllers/VerificationDocumentController");
const express = require("express");
const router = express.Router();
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

router.post(
  "/uploadCompanyDocument/:companyId/:uploadedBy",
  upload.single("files"),
  VerificationDocumentController.uploadCompanyDocument
);
router.post(
  "/getCompanyDocumentStatus/:companyId/:documentId",
  VerificationDocumentController.getCompanyDocumentStatus
);
router.get(
  "/viewCompanyDocumentDetail/:companyId/:documentId",
  VerificationDocumentController.viewCompanyDocumentDetail
);
router.get(
  "/listCompanyDocuments/:companyId",
  VerificationDocumentController.listCompanyDocuments
);
router.delete(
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
