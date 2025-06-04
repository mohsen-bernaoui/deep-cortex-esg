const express = require("express");
const router = express.Router();
const CompanyController = require("../../controllers/Super Admin Controllers/CompanyController");

// Company CRUD operations
router.post("/companies", CompanyController.createCompany);
router.patch("/companies/:companyId/verify", CompanyController.verifyCompany);
router.patch("/companies/:companyId/reject", CompanyController.rejectCompany);
router.patch("/companies/:companyId/archive", CompanyController.archiveCompany);
router.patch("/companies/:companyId/restore", CompanyController.restoreCompany);
router.delete("/companies/:companyId", CompanyController.deleteCompany);
router.get("/companies/:companyId", CompanyController.getCompanyDetails);
router.get("/companies", CompanyController.getAllCompanies);
router.put("/companies/:companyId", CompanyController.updateCompanyDetails);

// Company people management
router.get(
  "/companies/:companyId/employees",
  CompanyController.getAllCompanyEmployees
);
router.get(
  "/companies/:companyId/owners",
  CompanyController.getAllCompanyOwners
);
router.post(
  "/companies/:companyId/owners/:userId",
  CompanyController.addOwnerToCompany
);
router.delete(
  "/companies/:companyId/owners/:ownerId",
  CompanyController.removeOwnerFromCompany
);

module.exports = router;
