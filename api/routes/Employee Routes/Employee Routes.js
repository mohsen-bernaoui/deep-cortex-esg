const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { id: "self", companyId: "member" });

const EmployeeController = require("../../controllers/Employee Controllers/EmployeeController");

router.put("/updateProfile/:id", EmployeeController.updateProfile);
router.get("/viewEmployeeList/:companyId", EmployeeController.viewEmployeeList);

module.exports = router;
