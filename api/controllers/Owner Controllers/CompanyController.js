const Company = require("../../models/Company/Company");
const User = require("../../models/User/User");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const Owner = require("../../models/Company/Roles/Owner");
const Employee = require("../../models/Company/Roles/Employee");
const JoinRequest = require("../../models/Company/Company Requests/Join Request");
const LeaveRequest = require("../../models/Company/Company Requests/Leave Request");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");
const mongoose = require("mongoose");

const { GenerateCreateCompanyTokens } = require("../../utils/generateTokens");
class CompanyController {
  // Create a company
  async createCompany(req, res) {
    try {
      const { ownerId, ownerAttributes, ...companyData } = req.body;

      const user = await User.findById(ownerId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }

      // Check if company name already exists
      const companyExists = await CompanyInformation.findOne({
        CompanyName: companyData.organizationName,
      });

      if (companyExists) {
        return res
          .status(400)
          .send({ error: "Company with this name already exists" });
      }

      // Create CompanyInformation first
      const companyInfo = new CompanyInformation({
        CompanyName: companyData.organizationName,
        CompanyDescription: companyData.organizationDescription,
        CompanyAddress: companyData.address,
        CompanyWebsite: companyData.websiteURL,
        CompanyFounded: companyData.dateOfFoundation,
        CompanyFounderName: companyData.founderName,
        CompanyType: companyData.organizationType,
        CompanySectorOfActivity: companyData.sectorOfActivity,
        CompanyPhone: [companyData.phoneNumber],
        CompanyEmail: [companyData.email],
      });
      await companyInfo.save();

      // Create the owner record with provided attributes
      const owner = new Owner({
        UserId: ownerId,
        CompanyId: companyInfo._id,
        Occupation: ownerAttributes.occupation || "Founder",
        LinkedInProfile: ownerAttributes.linkedInProfile || "",
        UserDescription: ownerAttributes.userDescription || "",
        OwnerShip: true,
        Active: true,
      });
      await owner.save();

      // Create the company and associate the owner
      const company = new Company({
        Owners: [owner._id], // Link to Owner model
        CompanyInformation: companyInfo._id,
      });
      await company.save();

      // Assign the company to the owner
      user.Role = "owner";
      user.Company.push(company._id);
      await user.save();

      // Generate access tokens
      const AccessToken = GenerateCreateCompanyTokens(
        user._id,
        user.Active,
        user.Role,
        user.Company
      );

      res.status(201).send({
        AccessToken,
        CompanyInformation: companyInfo,
        Company: company,
        Owner: owner,
      });
    } catch (error) {
      res
        .status(500)
        .send({ error: "Failed to create company", details: error.message });
    }
  }

  // Delete a company
  async deleteCompany(req, res) {
    const { id } = req.params;
    const userId = req.User._id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).send({ error: "Invalid company ID" });
    }

    try {
      const company = await Company.findById(id);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Check if the user is authorized to delete the company
      if (!company.Owners.includes(userId)) {
        return res
          .status(403)
          .send({ error: "You are not authorized to delete this company" });
      }

      // Mark company as inactive instead of deleting
      company.Active = false;
      company.Verified = false;
      company.Owners = [];
      company.Employees = [];
      company.JoinRequest = [];
      company.LeaveRequest = [];
      company.PromotionRequest = [];

      await company.save();

      // Soft delete all related entities
      await Owner.updateMany({ CompanyId: id }, { $set: { Active: false } });

      await Employee.updateMany({ CompanyId: id }, { $set: { Active: false } });

      await JoinRequest.updateMany(
        { CompanyId: id },
        { $set: { Active: false } }
      );

      await LeaveRequest.updateMany(
        { CompanyId: id },
        { $set: { Active: false } }
      );

      await PromotionRequest.updateMany(
        { CompanyId: id },
        { $set: { Active: false } }
      );

      // Bulk update users to remove company from `ownedCompanies` and reset employee roles
      await User.updateMany(
        { _id: { $in: [...company.Employees, ...company.Owners] } },
        {
          $pull: { ownedCompanies: { companyId: company._id } }, // Remove the company from ownedCompanies
          $unset: { company: 1, occupation: 1, userDescription: 1 }, // Reset employee fields
          $set: { role: "pending" }, // Reset role for employees
        }
      );

      res.send({ message: "Company deleted successfully", company });
    } catch (error) {
      res
        .status(500)
        .send({ error: "Failed to delete company", details: error.message });
    }
  }

  // View company details
  async getCompaniesDetails(req, res) {
    try {
      const id = req.params.userId;

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      try {
        const owner = await Owner.findOne({ UserId: id });
        if (!owner) {
          return res.status(404).send({ error: "Owner record not found for this user" });
        }

        const companies = await Company.find({ Owners: owner._id });
        const companyInfo = await CompanyInformation.find({
          CompanyId: { $in: companies.map((c) => c._id) },
        });

        res.status(200).send({
          Company: companies[0] || null,
          Owner: owner,
          CompanyInformation: companyInfo[0] || null,
        });
      } catch (error) {
        res.status(500).send({
          error: "Failed to fetch company details",
          details: error.message,
        });
      }
    } catch (err) {
      res.status(500).send({
        error: "Failed to fetch company details",
        details: err.message,
      });
    }
  }
  // Update company details
  async updateCompanyDetails(req, res) {
    try {
      const { id } = req.params;
      const userId = req.User._id;
      const updateData = req.body;

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      const company = await Company.findById(id);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      if (!company.Owners.includes(userId)) {
        return res
          .status(403)
          .send({ error: "You are not authorized to update this company" });
      }

      // Update company information
      const companyInfo = await CompanyInformation.findById(
        company.CompanyInformation
      );
      if (!companyInfo) {
        return res.status(404).send({ error: "Company information not found" });
      }

      Object.assign(companyInfo, updateData);
      await companyInfo.save();

      res.status(200).send({
        message: "Company information updated successfully",
        companyInfo,
      });
    } catch (error) {
      res
        .status(500)
        .send({ error: "Failed to update company", details: error.message });
    }
  }

  // Get all companies
  async listCompanies(req, res) {
    try {
      const userId = req.User._id;
      const { page = 1, limit = 10 } = req.query;

      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).send({ error: "Invalid user ID" });
      }

      const companies = await Company.find({ Owners: userId })
        .populate("CompanyInformation")
        .skip((page - 1) * limit)
        .limit(parseInt(limit));

      const totalCompanies = await Company.countDocuments({ Owners: userId });

      res.send({
        companies,
        totalCompanies,
        page,
        totalPages: Math.ceil(totalCompanies / limit),
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch owned companies",
        details: error.message,
      });
    }
  }

  //get company ids
  async getCompanyIds(req, res) {
    try {
      const userId = req.params.id;
      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).send({ error: "Invalid user ID" });
      }

      const companies = await User.findById(userId).select("Company");
      res.status(200).send({ companyIds: companies });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch company IDs",
        details: error.message,
      });
    }
  }
  async getCompanySettings(req, res) {
    try {
      const { companyId } = req.params;
      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const companyInfo = await CompanyInformation.findById(company.CompanyInformation);
      if (!companyInfo) {
        return res.status(404).send({ error: "Company information not found" });
      }
      res.status(200).send({ Company: company, CompanyInformation: companyInfo });
    } catch (error) {
      res.status(500).send({ error: "Failed to fetch company settings", details: error.message });
    }
  }

  async updateCompanyById(req, res) {
    try {
      const { companyId } = req.params;
      const updateData = req.body;
      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const companyInfo = await CompanyInformation.findById(company.CompanyInformation);
      if (!companyInfo) {
        return res.status(404).send({ error: "Company information not found" });
      }
      Object.assign(companyInfo, updateData);
      await companyInfo.save();
      res.status(200).send({
        message: "Company settings updated successfully",
        CompanyInformation: companyInfo,
      });
    } catch (error) {
      res.status(500).send({ error: "Failed to update company settings", details: error.message });
    }
  }
}

module.exports = new CompanyController();
