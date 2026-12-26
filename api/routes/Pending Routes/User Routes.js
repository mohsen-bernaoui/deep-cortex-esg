const express = require("express");
const router = express.Router();
const UserController = require("../../controllers/Pending User Controllers/UserController");

router.get("/profile/:id", UserController.getProfile);
router.put("/profile/:id", UserController.updateProfile);
router.delete("/profile/:id", UserController.deleteProfile);

module.exports = router;
