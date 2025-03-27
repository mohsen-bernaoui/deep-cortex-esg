const express = require("express");
const router = express.Router();
const CompanyController = require("../../controllers/Pending User Controllers/CompanyController");

router.get("/getCompanyInfo", CompanyController.getCompanyInfo);
router.get("/getAvailableCompanies", CompanyController.getAvailableCompanies);

module.exports = router;
