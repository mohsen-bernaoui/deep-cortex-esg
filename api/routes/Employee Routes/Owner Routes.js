const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", id: "colleague" });

const OwnerController = require("../../controllers/Employee Controllers/OwnerController");

router.get("/getOwnerList", OwnerController.getOwnerList);
router.get("/getOwnerDetails", OwnerController.getOwnerDetails);

module.exports = router;
