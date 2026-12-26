const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { userId: "self" });
const OwnerSettingsController = require("../../controllers/Owner Controllers/OwnerSettingsController");

router.get("/:userId", OwnerSettingsController.getOwnerSettings);
router.put("/:userId", OwnerSettingsController.updateOwnerSettings);

module.exports = router;
