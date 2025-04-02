const express = require("express");
const router = express.Router();
const PendingController = require("../../controllers/Pending User Controllers/PendingController");

router.post("/join-company/:id", PendingController.joinCompany);
router.put("/cancel-request/:id/:companyid", PendingController.cancelRequest);
router.get("/view-request/:id", PendingController.viewRequest);
router.get(
  "/get-request-company/:id/:companyid",
  PendingController.viewRequestForCompany
);
module.exports = router;
