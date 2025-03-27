const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Super Admin Controllers/UserController");

router.post("/archiveUser", UserController.archiveUser);
router.delete("/deleteUser", UserController.deleteUser);
router.get("/getUserDetails", UserController.getUserDetails);
router.get("/listAllUsers", UserController.listAllUsers);
router.post("/approveUserRegistration", UserController.approveUserRegistration);
router.post("/manageCompanyUsers", UserController.manageCompanyUsers);

module.exports = router;
