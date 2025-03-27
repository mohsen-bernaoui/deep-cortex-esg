const express = require("express");
const router = express.Router();
const CompanyDocumentController = require("../../controllers/Super Admin Controllers/ComapnyDocumentController");

router.post("/validateDocument", CompanyDocumentController.validateDocument);
router.post("/approveDocument", CompanyDocumentController.approveDocument);
router.post("/rejectDocument", CompanyDocumentController.rejectDocument);
router.post("/archiveDocument", CompanyDocumentController.archiveDocument);
router.delete("/deleteDocument", CompanyDocumentController.deleteDocument);
router.get("/getDocumentDetails", CompanyDocumentController.getDocumentDetails);
router.get("/getAllDocuments", CompanyDocumentController.getAllDocuments);
router.put(
  "/updateDocumentDetails",
  CompanyDocumentController.updateDocumentDetails
);

module.exports = router;
