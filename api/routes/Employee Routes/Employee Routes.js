const express = require("express");
const router = express.Router();

const EmployeeController = require("../../controllers/Employee Controllers/EmployeeController");

router.post("/joinCompany", EmployeeController.joinCompany);
router.post("/cancelRequest", EmployeeController.cancelRequest);
router.get("/viewRequest", EmployeeController.viewRequest);
router.get("/updateProfile", EmployeeController.updateProfile);
router.get("/viewEmployeeList", EmployeeController.viewEmployeeList);

module.exports = router;
