const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");

class ComapnyController {
  async getCompany(req, res) {
    try {
      const companyId = req.params.companyId;
      const company = await Company.findById(companyId);

      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: companyId,
      });

      return res
        .status(200)
        .json({ Company: company, CompanyInformation: companyInformation });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}
module.exports = new ComapnyController();
