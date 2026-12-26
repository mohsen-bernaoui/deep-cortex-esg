const { protect } = require("../../middlewares/access");
const OwnerController = require("../../controllers/Owner Controllers/OwnerController");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", ownerId: "colleague" });

router.get("/getOwnerList/:companyId", OwnerController.getOwnerList);
router.get("/getOwnerDetails/:ownerId", OwnerController.getOwnerDetails);

module.exports = router;
