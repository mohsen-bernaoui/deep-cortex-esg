const express = require("express");
const CompanyController = require("../controllers/CompanyController");
const router = express.Router();

router.post("/companies", CompanyController.CreateCompany);
router.put("/companies/:id/:userId", CompanyController.UpdateCompany);
router.delete("/companies/:id", CompanyController.DeleteCompany);
router.get("/companies/:id", CompanyController.GetCompany);
router.get("/companies", CompanyController.GetAllCompanies);
router.post("/companies/accept", CompanyController.AcceptEmployee);
router.post("/companies/reject", CompanyController.RejectEmployee);
router.post("/companies/join-request", CompanyController.RequestToJoinCompany);
router.get("/companies/:companyId/users", CompanyController.getUsersInCompany);
router.post("/companies/kick", CompanyController.KickEmployee);
router.get(
  "/companies/get-requesting-users",
  CompanyController.GetRequestingUsers
);
router.get("/companies/get-employees/:companyId", CompanyController.GetEmployees);
module.exports = router;
