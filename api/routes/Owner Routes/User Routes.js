const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { id: "self" });
const UserController = require("../../controllers/Owner Controllers/UserController");

router.get("/profile/:id", UserController.viewPersonalInfo);
router.get("/getUserDetails", UserController.getUserDetails);
router.post("/updateProfile", UserController.updateProfile);
router.get("/updateUserDetails", UserController.updateUserDetails);

module.exports = router;
