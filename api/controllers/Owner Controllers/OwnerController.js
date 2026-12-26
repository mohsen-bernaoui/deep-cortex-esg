const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const Owner = require("../../models/Company/Roles/Owner");
const UserInformation = require("../../models/User/User Information");

class OwnerController {
  // Get Owner list from the Owner model
  async getOwnerList(req, res) {
    try {
      const { companyId } = req.params;

      // Find the company by companyId
      const company = await Company.findById(companyId).populate("Owners");
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      const owners = await Owner.find({ CompanyId: companyId });
      return res.status(200).send(owners);
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching owner list",
        details: error.message,
      });
    }
  }

  // Get Owner details from the user information
  async getOwnerDetails(req, res) {
    try {
      const { ownerId } = req.params;

      // Find the owner by ownerId
      const owner = await Owner.findById(ownerId).populate("UserId");
      if (!owner) {
        return res.status(404).send({ error: "Owner not found" });
      }

      // Fetch the user's personal information
      const userInfo = await UserInformation.findOne({
        UserId: owner.UserId,
        CompanyId: owner.CompanyId,
      });
      if (!userInfo) {
        return res.status(404).send({ error: "User information not found" });
      }

      // Return owner details and user information
      return res.status(200).send({ owner, userInfo });
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching owner details",
        details: error.message,
      });
    }
  }
}

module.exports = new OwnerController();
