const express = require("express");
const router = express.Router();
const SuperAdminController = require("../../controllers/Super Admin Controllers/SuperAdminController");

router.get("/", SuperAdminController.getAllSuperadmins);
router.post("/", SuperAdminController.createSuperadmin);
router.put(
  "/:id/permissions",
  SuperAdminController.updateSuperadminPermissions
);
router.delete("/:id", SuperAdminController.deleteSuperadmin);
router.get("/permissions", SuperAdminController.getMyPermissions);

module.exports = router;
