const express = require("express");
const router = express.Router();
const EmployeeController = require("../../controllers/Super Admin Controllers/EmployeeController");

// Employee CRUD operations
router.post(
  "/join-requests/:joinRequestId/approve",
  EmployeeController.addEmployee
);
router.patch(
  "/employees/:employeeId/remove",
  EmployeeController.removeEmployee
);
router.patch(
  "/employees/:employeeId/archive",
  EmployeeController.archiveEmployee
);
router.patch(
  "/employees/:employeeId/restore",
  EmployeeController.restoreEmployee
);
router.delete("/employees/:employeeId", EmployeeController.deleteEmployee);
router.put("/employees/:employeeId", EmployeeController.updateEmployeeDetails);
router.get("/employees/:employeeId", EmployeeController.getEmployeeDetails);
router.get("/employees", EmployeeController.getAllEmployees);

// Employee promotion
router.post(
  "/employees/:employeeId/promote",
  EmployeeController.promoteEmployee
);

module.exports = router;
