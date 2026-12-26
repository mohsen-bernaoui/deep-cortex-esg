const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { companyId: "member" });
const CompanyController = require("../../controllers/Employee Controllers/CompanyController");

router.get("/getCompany/:companyId", CompanyController.getCompany);

module.exports = router;