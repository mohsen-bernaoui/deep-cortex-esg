const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Employee Controllers/UserController");

router.get("/viewPersonalInfo", UserController.viewPersonalInfo);
router.post("/updateProfile", UserController.updateProfile);
router.get("/viewEmployeeDetails", UserController.viewEmployeeDetails);

module.exports = router;
