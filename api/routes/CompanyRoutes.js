const express = require("express");
const CompanyController = require("../controllers/CompanyController");
const router = express.Router();

router.post("/companies", CompanyController.CreateCompany);

router.put("/companies/:id", CompanyController.UpdateCompany);

router.delete("/companies/:id", CompanyController.DeleteCompany);

router.get("/companies/:id", CompanyController.GetCompany);

router.get("/companies", CompanyController.GetAllCompanies);

router.post("/companies/employee", CompanyController.AcceptEmployee);
router.post("/companies/join-request", CompanyController.RequestToJoinCompany);
module.exports = router;
