const express = require("express");
const router = express.Router();
const OwnerSettingsController = require("../../controllers/Owner Controllers/OwnerSettingsController");

router.get("/:userId", OwnerSettingsController.getOwnerSettings);
router.put("/:userId", OwnerSettingsController.updateOwnerSettings);

module.exports = router;
