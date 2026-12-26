const express = require("express");
const router = express.Router();
const CompanyController = require("../../controllers/Employee Controllers/CompanyController");

router.get("/getCompany/:companyId", CompanyController.getCompany);

module.exports = router;