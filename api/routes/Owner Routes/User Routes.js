const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Owner Controllers/UserController");

router.get("/viewPersonalInfo", UserController.viewPersonalInfo);
router.get("/getUserDetails", UserController.getUserDetails);
router.post("/updateProfile", UserController.updateProfile);
router.get("/updateUserDetails", UserController.updateUserDetails);

module.exports = router;
