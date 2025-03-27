const express = require("express");
const router = express.Router();
const EmployeeController = require("../../controllers/Super Admin Controllers/EmployeeController");

router.post("/addEmployee", EmployeeController.addEmployee);
router.post("/removeEmployee", EmployeeController.removeEmployee);
router.post("/archiveEmployee", EmployeeController.archiveEmployee);
router.delete("/deleteEmployee", EmployeeController.deleteEmployee);
router.put("/updateEmployeeDetails", EmployeeController.updateEmployeeDetails);
router.get("/getEmployeeDetails", EmployeeController.getEmployeeDetails);
router.get("/getAllEmployees", EmployeeController.getAllEmployees);

module.exports = router;
