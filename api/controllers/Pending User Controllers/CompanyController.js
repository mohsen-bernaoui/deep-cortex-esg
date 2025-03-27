const CompanyInformation = require("../../models/Company/Company Information/Company Information");

class CompanyController {
  async getCompanyInfo(req, res) {
    try {
      const { companyId } = req.params;

      const company = await CompanyInformation.findById(companyId).select(
        "-CompanyRemovedOwners"
      );

      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      res.status(200).send({
        message: "Company information retrieved successfully",
        companyInformation: company,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to retrieve company information",
        details: error.message,
      });
    }
  }

  async getAvailableCompanies(req, res) {
    try {
      const companies = await CompanyInformation.find({ Active: true }).select(
        "-CompanyRemovedOwners"
      );

      res.status(200).send({
        message: "Available companies retrieved successfully",
        companies,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to retrieve available companies",
        details: error.message,
      });
    }
  }
}

module.exports = new CompanyController();
