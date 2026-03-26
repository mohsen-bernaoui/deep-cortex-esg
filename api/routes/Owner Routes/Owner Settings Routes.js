const express = require("express");
const router = express.Router();
const OwnerSettingsController = require("../../controllers/Owner Controllers/OwnerSettingsController");

router.get("/:userId", OwnerSettingsController.getOwnerSettings);

module.exports = router;
