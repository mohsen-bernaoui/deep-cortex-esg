const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");
const { GenerateCreateCompanyTokens } = require("../../utils/generateTokens");

class CompanyController {
  async getCompanyInfo(req, res) {
    try {
      const companyid = req.params.companyid;
      const companyId = companyid;

      const companyInfo = await CompanyInformation.findOne({
        CompanyId: companyId,
      });
      if (companyInfo.length === 0) {
        return res.status(200).send({ CompanyInformation: [] });
      }
      if (!companyInfo) {
        return res.status(404).send({ error: "Company Information not found" });
      }
      const company = await Company.findById(companyInfo.CompanyId, {
        Active: true,
      });

      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      res.status(200).send({
        Company: company,
        CompanyInformation: companyInfo,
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
      const companies = await Company.find({ Active: true });

      // Get all company IDs to fetch their information
      const companyIds = companies.map((company) => company._id);

      // Find all company information documents that reference these companies
      const companyInfos = await CompanyInformation.find({
        CompanyId: { $in: companyIds },
      });

      // Create a map of companyId -> companyInfo for quick lookup
      const companyInfoMap = new Map();
      companyInfos.forEach((info) => {
        companyInfoMap.set(info.CompanyId.toString(), info);
      });

      // Combine companies with their information
      const result = companies
        .map((company) => {
          return {
            company: company,
            companyInfo: companyInfoMap.get(company._id.toString()),
          };
        })
        .filter((item) => item.companyInfo); // Filter out companies without info

      res.status(200).send({
        Company: result,
      });
    } catch (error) {
      res.status(500).send({
        success: false,
        error: "Failed to retrieve available companies",
        details: error.message,
      });
    }
  }

  async createCompany(req, res) {
    try {
      const { ownerAttributes, companyData } = req.body;

      const id = req.params.id;
      const userId = id;
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }
      if (user.Role !== "pending") {
        return res
          .status(403)
          .send({ error: "User is not authorized to create a company" });
      }
      const companyExists = await CompanyInformation.findOne({
        CompanyName: companyData.CompanyName,
      });
      if (companyExists) {
        return res
          .status(400)
          .send({ error: "Company with this name already exists" });
      }

      const companyInfo = new CompanyInformation({
        CompanyName: companyData.CompanyName,
        CompanyDescription: companyData.CompanyDescription,
        CompanyAddress: {
          CompanyCountry: companyData.CompanyAddress.CompanyCountry,
          CompanyState: companyData.CompanyAddress.CompanyState,
          CompanyCity: companyData.CompanyAddress.CompanyCity,
          CompanyZipCode: companyData.CompanyAddress.CompanyZipCode,
          CompanyStreet: companyData.CompanyAddress.CompanyStreet,
        },
        CompanyWebsite: companyData.CompanyWebsite,
        CompanyFounded: companyData.CompanyFounded,
        CompanyFounderName: companyData.CompanyFounderName,
        CompanyType: companyData.CompanyType,
        CompanySectorOfActivity: companyData.CompanySectorOfActivity,
        CompanyPhone: companyData.CompanyPhone,
        CompanyEmail: companyData.CompanyEmail,
      });
      await companyInfo.save();
      const ownerId = userId;
      const owner = new Owner({
        UserId: ownerId,
        Occupation: ownerAttributes.Occupation || "Founder",
        LinkedInProfile: ownerAttributes.LinkedInProfile || "",
        UserDescription: ownerAttributes.UserDescription || "",
        CompanyEmail: companyData.CompanyEmail,
        OwnerShip: true,
        Active: true,
      });
      await owner.save();
      const company = new Company({
        Owners: [owner._id],
        CompanyInformation: companyInfo._id,
      });
      await company.save();
      //add company id to the owner
      owner.CompanyId = company._id;
      await owner.save();
      user.Role = "owner";
      user.Company = company._id;
      companyInfo.CompanyId = company._id;
      await companyInfo.save();
      await user.save();
      const AccessToken = GenerateCreateCompanyTokens(
        user._id,
        user.Active,
        user.Role,
        user.Company
      );
      res.status(200).send({
        AccessToken: AccessToken,
        CompanyInformation: companyInfo,
        Company: company,
        Owner: owner,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to create company",
        details: error.message,
      });
    }
  }
}

module.exports = new CompanyController();
