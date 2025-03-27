const express = require("express");
const router = express.Router();
const PendingController = require("../../controllers/Pending User Controllers/PendingController");
    
router.post("/joinCompany", PendingController.joinCompany);
router.put("/cancelRequest", PendingController.cancelRequest);
router.get("/viewRequest", PendingController.viewRequest);

module.exports = router;
