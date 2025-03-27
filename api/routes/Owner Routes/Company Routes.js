const CompanyController = require("../../controllers/Owner Controllers/CompanyController");

const express = require("express");
const router = express.Router();

router.post("/createCompany", CompanyController.createCompany);
router.post("/deleteCompany", CompanyController.deleteCompany);
router.post("/getCompanyDetails", CompanyController.getCompanyDetails);
router.post("/updateCompanyDetails", CompanyController.updateCompanyDetails);
router.post("/listCompanies", CompanyController.listCompanies);

module.exports = router;
