const express = require("express");
const router = express.Router();
const PermissionsController = require("../../controllers/Owner Controllers/PermissionsController");

router.get("/:companyId", PermissionsController.getPermissions);
router.get("/:companyId/users", PermissionsController.getUserPermissions);
router.put("/:companyId/users/:userId", PermissionsController.updateUserPermissions);
router.patch("/:companyId/users/:userId/toggle", PermissionsController.toggleUserPermission);

module.exports = router;
