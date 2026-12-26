const { protect } = require("../../middlewares/access");
const ValidationController = require("../../controllers/Common Controllers/ValidationController");
const express = require("express");
const router = express.Router();
protect(router, { id: "self", userId: "self", companyId: "member" });

router.post("/verify", ValidationController.verify);
router.get("/status", ValidationController.getValidationStatus);
router.get("/role/:id", ValidationController.getRole);
router.get(
  "/getCompanyDetailsById/:id",
  ValidationController.getCompanyDetailsById
);
router.get("/getCompanyById/:companyId", ValidationController.getCompanyById);
router.get("/getCompaniesWithNames/:userId", ValidationController.getCompaniesWithNames);
module.exports = router;
