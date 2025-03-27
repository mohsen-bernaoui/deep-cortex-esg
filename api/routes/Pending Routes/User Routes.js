const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Pending User Controllers/UserController");

router.get("/getProfile", UserController.getProfile);
router.post("/updateProfile", UserController.updateProfile);
router.delete("/deleteProfile", UserController.deleteProfile);

module.exports = router;
