const express = require("express");
const UserController = require("../controllers/UserController");
const router = express.Router();

router.put("/update-user", UserController.UpdateUser);
router.put("/update-password", UserController.UpdatePassword);
router.put("/update-owner-role", UserController.UpdateOwnerRole);
router.delete("/delete-user", UserController.DeleteUser);
router.get("/get-user/:id", UserController.GetUser);
router.get("/get-all-users", UserController.GetAllUsers);
router.get("/check-affiliation", UserController.CheckAffiliation);
router.get("/check-role/:id", UserController.CheckRole);
module.exports = router;
