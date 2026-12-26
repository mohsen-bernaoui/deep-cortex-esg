const express = require("express");
const router = express.Router();
const profileController = require("../../controllers/Super Admin Controllers/ProfileController");

router.get("/", profileController.getAllUsers);
router.get("/:id", profileController.getMyProfile);
router.put("/:id", profileController.updateMyProfile);
router.patch("/:id/permissions", profileController.updateMyPermissions);
router.delete("/admin/:id", profileController.deleteAdmin);
router.patch("/admin/:id/archive", profileController.archiveAdmin);

module.exports = router;
