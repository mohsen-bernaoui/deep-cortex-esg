const express = require("express");
const router = express.Router();
const EmployeeLeaveController = require("../../controllers/Owner Controllers/EmployeeLeaveController");

router.post(
  "/fetchEmployeeLeaveRequests",
  EmployeeLeaveController.fetchEmployeeLeaveRequests
);
router.post(
  "/handleEmployeeLeave",
  EmployeeLeaveController.handleEmployeeLeave
);
router.get(
  "/viewEmployeeLeaveStatus",
  EmployeeLeaveController.viewEmployeeLeaveStatus
);
router.get(
  "/viewEmployeeLeaveHistory",
  EmployeeLeaveController.viewEmployeeLeaveHistory
);
router.post(
  "/viewAllEmployeeLeaveRequests",
  EmployeeLeaveController.viewAllEmployeeLeaveRequests
);

module.exports = router;
