const express = require("express");
const router = express.Router();
const LeaveController = require("../../controllers/Employee Controllers/LeaveController");
router.post("/applyLeave", LeaveController.applyLeave);
router.post("/leaveCompany", LeaveController.leaveCompany);
router.get("/viewLeaveStatus", LeaveController.viewLeaveStatus);
router.post("/cancelLeave", LeaveController.cancelLeave);
module.exports = router;
