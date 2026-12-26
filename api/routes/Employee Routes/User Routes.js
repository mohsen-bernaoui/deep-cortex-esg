const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Employee Controllers/UserController");

router.get("/personal/:id", UserController.viewPersonalInfo);
router.put("/profile/:id", UserController.updateProfile);

module.exports = router;
