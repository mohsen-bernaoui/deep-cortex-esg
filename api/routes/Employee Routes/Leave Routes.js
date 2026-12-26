const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", employeeId: "ownEmployee", leaverequestId: "ownLeave" });
const LeaveController = require("../../controllers/Employee Controllers/LeaveController");

router.post("/apply/:employeeId/:companyId", LeaveController.applyLeave);
router.post(
  "/leaveCompany/:employeeId/:companyId",
  LeaveController.leaveCompany
);
router.get("/status/:leaverequestId", LeaveController.viewLeaveStatus);
router.delete("/cancel/:leaverequestId", LeaveController.cancelLeave);

module.exports = router;
