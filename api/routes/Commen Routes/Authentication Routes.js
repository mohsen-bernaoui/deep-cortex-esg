const { checkToken } = require("../../middlewares/authMiddleware");
const { allow } = require("../../middlewares/access");
const express = require("express");
const AuthenticationController = require("../../controllers/Common Controllers/AuthenticationController");
const router = express.Router();

router.post("/register", AuthenticationController.register);
router.post("/login", AuthenticationController.login);
router.post("/logout", AuthenticationController.logout);
router.post("/verify", AuthenticationController.verifyEmail);
router.post("/refreshToken", AuthenticationController.refreshToken);
router.post("/resetPassword", AuthenticationController.resetPassword);
router.post("/changePassword", checkToken, allow(), AuthenticationController.changePassword);

module.exports = router;
