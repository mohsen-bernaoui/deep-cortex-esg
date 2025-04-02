const ValidationController = require("../../controllers/Common Controllers/ValidationController");
const express = require("express");
const router = express.Router();

router.post("/verify", ValidationController.verify);
router.get("/status", ValidationController.getValidationStatus);
router.get("/role/:id", ValidationController.getRole);

module.exports = router;
