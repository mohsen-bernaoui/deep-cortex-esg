const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");
const { GenerateGetRoleToken } = require("../../utils/generateTokens");
const VerifyCookie = require("../../utils/VerifyCookie");

class ValidationController {
  verify(req, res) {
    return res.status(501).json({ message: "Verification not yet implemented." });
  }

  getValidationStatus(req, res) {
    return res.status(501).json({ message: "Validation status not yet implemented." });
  }
  //Get Role
  async getRole(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);
      if (!user) {
        return res.status(400).json({ message: "User does not exist" });
      }
      if (!user.Active) {
        return res.status(400).json({ message: "User is not active" });
      }
      const Role = user.Role;
      const AccessToken = GenerateGetRoleToken(
        user._id,
        user.Active,
        user.Role,
        user.Company
      );
      const isAuthenticated = await VerifyCookie(req.cookies);
      res.status(200).json({ Role, AccessToken, isAuthenticated });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  // Check affiliation
  async checkAffiliation(req, res) {
    try {
      const { email } = req.body;
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        return res.status(400).json({ message: "User does not exist" });
      }
      const userInformation = await UserInformation.findOne({
        UserId: existingUser._id,
      });
      const affiliation = userInformation.IsAffiliated;
      res.status(200).json({ affiliation });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
  async getCompanyDetailsById(req, res) {
    try {
      const id = req.params.id;

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }
      const user = await User.findById(id);
      if (!user) {
        return res.status(400).json({ message: "User does not exist" });
      }
      if (!user.Active) {
        return res.status(400).json({ message: "User is not active" });
      }

      res.send({
        Companies: user.Company,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch company details",
        details: error.message,
      });
    }
  }
  async getCompaniesWithNames(req, res) {
    try {
      const { userId } = req.params;
      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).send({ error: "Invalid user ID" });
      }
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }
      const companyIds = user.Company || [];
      const companyInfos = await CompanyInformation.find(
        { CompanyId: { $in: companyIds } },
        { CompanyId: 1, CompanyName: 1 }
      );
      res.status(200).send({ Companies: companyInfos });
    } catch (error) {
      res.status(500).send({ error: "Failed to fetch companies", details: error.message });
    }
  }

  async getCompanyById(req, res) {
    try {
      const CompanyId = req.params.companyId;

      if (!mongoose.isValidObjectId(CompanyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      const company = await Company.findById(CompanyId);

      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: company._id,
      });
      if (!companyInformation) {
        return res.status(404).send({ error: "Company information not found" });
      }
      res
        .status(200)
        .send({ Company: company, CompanyInformation: companyInformation });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch company details",
        details: error.message,
      });
    }
  }
}

module.exports = new ValidationController();
