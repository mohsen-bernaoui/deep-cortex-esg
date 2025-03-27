const express = require("express");
const router = express.Router();
const CompanyController = require("../../controllers/Super Admin Controllers/CompanyController");

router.post("/createCompany", CompanyController.createCompany);
router.post("/verifyCompany", CompanyController.verifyCompany);
router.post("/rejectCompany", CompanyController.rejectCompany);
router.post("/archiveCompany", CompanyController.archiveCompany);
router.delete("/deleteCompany", CompanyController.deleteCompany);
router.get("/getCompanyDetails", CompanyController.getCompanyDetails);
router.get("/getAllCompanies", CompanyController.getAllCompanies);
router.put("/updateCompanyDetails", CompanyController.updateCompanyDetails);
router.get("/getAllCompanyEmployees", CompanyController.getAllCompanyEmployees);
router.get("/getAllCompanyUsers", CompanyController.getAllCompanyUsers);
router.get("/getAllCompanyOwners", CompanyController.getAllCompanyOwners);
router.get(
  "/getAllCompanyEsgDocuments",
  CompanyController.getAllCompanyEsgDocuments
);
router.get(
  "/getAllCompanyOwnershipDocuments",
  CompanyController.getAllCompanyOwnershipDocuments
);

module.exports = router;
