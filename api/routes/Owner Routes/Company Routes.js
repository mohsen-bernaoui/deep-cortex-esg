const CompanyController = require("../../controllers/Owner Controllers/CompanyController");

const express = require("express");
const router = express.Router();

router.post("/createCompany", CompanyController.createCompany);
router.post("/deleteCompany", CompanyController.deleteCompany);
router.get(
  "/getCompaniesDetails/:userId",
  CompanyController.getCompaniesDetails
);
router.get(
  "/getCompanyDetailsById/:companyId",
  CompanyController.getCompanyDetailsById
);
router.post("/updateCompanyDetails", CompanyController.updateCompanyDetails);
router.get("/listCompanies", CompanyController.listCompanies);
router.get("/getCompanyIds/:id", CompanyController.getCompanyIds);

module.exports = router;
