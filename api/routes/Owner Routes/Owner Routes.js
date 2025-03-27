const OnwerController = require("../../controllers/Owner Controllers/OwnerController");
const express = require("express");
const router = express.Router();

router.post("/getOwnerList", OnwerController.getOwnerList);
router.post("/getOwnerDetails", OnwerController.getOwnerDetails);

module.exports = router;
