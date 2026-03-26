const OwnerController = require("../../controllers/Owner Controllers/OwnerController");
const express = require("express");
const router = express.Router();

router.get("/getOwnerList/:companyId", OwnerController.getOwnerList);
router.get("/getOwnerDetails/:ownerId", OwnerController.getOwnerDetails);

module.exports = router;
