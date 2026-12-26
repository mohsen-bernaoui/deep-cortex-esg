const { protect } = require("../../middlewares/access");
const express = require("express");
const router = express.Router();
protect(router, { id: "self" });
const CompanyController = require("../../controllers/Pending User Controllers/CompanyController");

router.get("/getCompanyInfo/:companyid", CompanyController.getCompanyInfo);
router.get("/getAvailableCompanies", CompanyController.getAvailableCompanies);
router.post("/createCompany/:id", CompanyController.createCompany);
module.exports = router;
