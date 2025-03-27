const express = require("express");
const router = express.Router();
const EsgDocumentController = require("../../controllers/Super Admin Controllers/EsgDocumentController");

router.post("/validateDocument", EsgDocumentController.validateDocument);
router.post("/approveDocument", EsgDocumentController.approveDocument);
router.post("/rejectDocument", EsgDocumentController.rejectDocument);
router.post("/archiveDocument", EsgDocumentController.archiveDocument);
router.delete("/deleteDocument", EsgDocumentController.deleteDocument);
router.get("/getDocumentDetails", EsgDocumentController.getDocumentDetails);
router.get("/getAllDocuments", EsgDocumentController.getAllDocuments);
router.put("/updateDocumentDetails", EsgDocumentController.updateDocumentDetails);

module.exports = router;
