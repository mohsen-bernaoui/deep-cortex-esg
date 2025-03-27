const express = require("express");
const router = express.Router();
const EmployeeController = require("../../controllers/Owner Controllers/EmployeeController");

router.post("/addEmployee", EmployeeController.addEmployee);
router.post("/rejectEmployee", EmployeeController.rejectEmployee);
router.get("/getEmployeeDetails", EmployeeController.getEmployeeDetails);
router.post("/removeEmployee", EmployeeController.removeEmployee);
router.get("/viewCompanyEmployees", EmployeeController.viewCompanyEmployees);
router.get("/viewJoinRequests", EmployeeController.viewJoinRequests);

module.exports = router;
