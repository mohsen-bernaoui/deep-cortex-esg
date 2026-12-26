const Company = require("../../models/Company/Company");
const Owner = require("../../models/Company/Roles/Owner");

class OwnerController {
  async getOwnerList(req, res) {
    try {
      const company = await Company.findById(req.params.companyId).populate(
        "Owners"
      );

      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }

      return res.status(200).json({ owners: company.Owners });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "An error occurred", error: err.message });
    }
  }

  async getOwnerDetails(req, res) {
    try {
      const owner = await Owner.findById(req.params.id)
        .populate("UserId")
        .populate("CompanyId");

      if (!owner) {
        return res.status(404).json({ message: "Owner not found" });
      }

      return res.status(200).json({ owner });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "An error occurred", error: err.message });
    }
  }
}
module.exports = new OwnerController();
