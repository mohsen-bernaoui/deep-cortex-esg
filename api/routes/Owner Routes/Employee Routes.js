const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member" });
const EmployeeController = require("../../controllers/Owner Controllers/EmployeeController");

router.post("/addEmployee", EmployeeController.addEmployee);
router.post("/rejectEmployee", EmployeeController.rejectEmployee);
router.get("/getEmployeeDetails", EmployeeController.getEmployeeDetails);
router.post("/removeEmployee", EmployeeController.removeEmployee);
router.get("/viewCompanyEmployees/:companyId", EmployeeController.viewCompanyEmployees);
router.get("/viewJoinRequests/:companyId", EmployeeController.viewJoinRequests);

module.exports = router;
