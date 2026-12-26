const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Super Admin Controllers/UserController");

// User management routes
router.patch("/users/:userId/archive", UserController.archiveUser);
router.patch("/users/:userId/restore", UserController.restoreUser);
router.delete("/users/:userId", UserController.deleteUser);
router.get("/users/:userId", UserController.getUserDetails);
router.get("/users", UserController.listAllUsers);
router.patch("/users/:userId/role", UserController.updateUserRole);

module.exports = router;