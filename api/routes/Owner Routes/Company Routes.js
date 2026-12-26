const { protect } = require("../../middlewares/access");
const CompanyController = require("../../controllers/Owner Controllers/CompanyController");

const express = require("express");
const router = express.Router();
protect(router, { companyId: "member", userId: "self", id: "self" });
exports.router = router;

router.post("/createCompany", CompanyController.createCompany);
router.post("/deleteCompany", CompanyController.deleteCompany);
router.get(
  "/getCompaniesDetails/:userId",
  CompanyController.getCompaniesDetails
);
router.post("/updateCompanyDetails", CompanyController.updateCompanyDetails);
router.get("/listCompanies", CompanyController.listCompanies);
router.get("/getCompanyIds/:id", CompanyController.getCompanyIds);
router.get("/:companyId", CompanyController.getCompanySettings);
router.put("/:companyId", CompanyController.updateCompanyById);

module.exports = router;
