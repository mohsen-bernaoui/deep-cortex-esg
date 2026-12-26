const express = require("express");
const router = express.Router();

const OwnerController = require("../../controllers/Employee Controllers/OwnerController");

router.get("/getOwnerList", OwnerController.getOwnerList);
router.get("/getOwnerDetails", OwnerController.getOwnerDetails);

module.exports = router;
