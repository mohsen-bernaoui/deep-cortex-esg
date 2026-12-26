const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const Owner = require("../../models/Company/Roles/Owner");
const Employee = require("../../models/Company/Roles/Employee");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class CompanyController {
  // Create a new company
  async createCompany(req, res) {
    try {
      const { companyData, companyInfoData, ownerId } = req.body;

      // Create company information first
      const companyInformation = await CompanyInformation.create(
        companyInfoData
      );

      // Create company with the owner
      const company = await Company.create({
        ...companyData,
        CompanyInformation: companyInformation._id,
        Owners: [ownerId],
      });

      // Update the owner record
      await Owner.findByIdAndUpdate(ownerId, {
        CompanyId: company._id,
        OwnerShip: true,
      });

      // Update user role to owner
      const owner = await Owner.findById(ownerId);
      await User.findByIdAndUpdate(owner.UserId, { Role: "owner" });

      const populatedCompany = await Company.findById(company._id)
        .populate("Owners")
        .populate("CompanyInformation");

      res.status(201).json({
        success: true,
        Company: populatedCompany,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Verify a company
  async verifyCompany(req, res) {
    try {
      const { companyId } = req.params;

      const company = await Company.findByIdAndUpdate(
        companyId,
        { Verified: true },
        { new: true }
      ).populate("CompanyInformation");

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: company.CompanyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Reject a company
  async rejectCompany(req, res) {
    try {
      const { companyId } = req.params;
      const { reason } = req.body;

      const company = await Company.findByIdAndUpdate(
        companyId,
        { Verified: false, Active: false },
        { new: true }
      ).populate("CompanyInformation");

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: company.CompanyInformation,
        message: `Company rejected: ${reason}`,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Archive a company
  async archiveCompany(req, res) {
    try {
      const { companyId } = req.params;

      const company = await Company.findByIdAndUpdate(
        companyId,
        { Active: false },
        { new: true }
      ).populate("CompanyInformation");

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: company.CompanyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Restore an archived company
  async restoreCompany(req, res) {
    try {
      const { companyId } = req.params;

      const company = await Company.findByIdAndUpdate(
        companyId,
        { Active: true },
        { new: true }
      ).populate("CompanyInformation");

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: company.CompanyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Permanently delete a company
  async deleteCompany(req, res) {
    try {
      const { companyId } = req.params;

      const company = await Company.findById(companyId).populate(
        "CompanyInformation"
      );
      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      // Delete related information
      await CompanyInformation.findByIdAndDelete(
        company.CompanyInformation._id
      );
      await Company.findByIdAndDelete(companyId);

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: company.CompanyInformation,
        message: "Company permanently deleted",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get company details
  async getCompanyDetails(req, res) {
    try {
      const { companyId } = req.params;

      const company = await Company.findById(companyId)
        .populate("Owners")
        .populate("Employees")
        .populate("CompanyInformation");

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: company.CompanyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all companies
  async getAllCompanies(req, res) {
    try {
      const { verified, active, page = 1, limit = 10 } = req.query;

      const query = {};
      if (verified !== undefined) query.Verified = verified === "true";
      if (active !== undefined) query.Active = active === "true";

      const companies = await Company.find(query)
        .populate("CompanyInformation")
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const count = await Company.countDocuments(query);

      res.status(200).json({
        success: true,
        data: companies,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update company details
  async updateCompanyDetails(req, res) {
    try {
      const { companyId } = req.params;
      const { companyData, companyInfoData } = req.body;

      // Update company information
      const companyInformation = await CompanyInformation.findByIdAndUpdate(
        companyData.CompanyInformation,
        companyInfoData,
        { new: true }
      );

      // Update company
      const company = await Company.findByIdAndUpdate(companyId, companyData, {
        new: true,
      }).populate("CompanyInformation");

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all company Employees with user information
  async getAllCompanyEmployees(req, res) {
    try {
      const { companyId } = req.params;
      const { active, page = 1, limit = 10 } = req.query;

      const query = { CompanyId: companyId };
      if (active !== undefined) query.Active = active === "true";

      const employees = await Employee.find(query)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      // Get user and user information for each employee
      const employeesWithDetails = await Promise.all(
        employees.map(async (employee) => {
          const user = await User.findById(employee.UserId).select("-Password");
          const userInformation = await UserInformation.findOne({
            UserId: employee.UserId,
          });
          return {
            Employee: employee,
            User: user,
            UserInformation: userInformation,
          };
        })
      );

      const count = await Employee.countDocuments(query);

      res.status(200).json({
        success: true,
        data: employeesWithDetails,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all company Owners with user information
  async getAllCompanyOwners(req, res) {
    try {
      const { companyId } = req.params;
      const { active, page = 1, limit = 10 } = req.query;

      const query = { CompanyId: companyId };
      if (active !== undefined) query.Active = active === "true";

      const owners = await Owner.find(query)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      // Get user and user information for each owner
      const ownersWithDetails = await Promise.all(
        owners.map(async (owner) => {
          const user = await User.findById(owner.UserId).select("-Password");
          const userInformation = await UserInformation.findOne({
            UserId: owner.UserId,
          });
          return {
            Owner: owner,
            User: user,
            UserInformation: userInformation,
          };
        })
      );

      const count = await Owner.countDocuments(query);

      res.status(200).json({
        success: true,
        data: ownersWithDetails,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Add owner to company
  async addOwnerToCompany(req, res) {
    try {
      const { companyId, userId } = req.params;
      const { occupation, linkedInProfile, userDescription } = req.body;

      // Check if user exists
      const user = await User.findById(userId);
      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      // Check if company exists
      const company = await Company.findById(companyId);
      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      // Create owner record
      const owner = await Owner.create({
        UserId: userId,
        CompanyId: companyId,
        Occupation: occupation,
        LinkedInProfile: linkedInProfile,
        UserDescription: userDescription,
        OwnerShip: true,
      });

      // Add owner to company
      await Company.findByIdAndUpdate(companyId, {
        $addToSet: { Owners: owner._id },
      });

      // Update user role
      await User.findByIdAndUpdate(userId, { Role: "owner" });

      const userInformation = await UserInformation.findOne({ UserId: userId });

      res.status(201).json({
        success: true,
        Owner: owner,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Remove owner from company
  async removeOwnerFromCompany(req, res) {
    try {
      const { companyId, ownerId } = req.params;

      // Remove owner from company
      await Company.findByIdAndUpdate(companyId, {
        $pull: { Owners: ownerId },
      });

      // Update owner record
      const owner = await Owner.findByIdAndUpdate(
        ownerId,
        { Active: false, OwnerShip: false },
        { new: true }
      );

      // Update user role if they're not an owner of any other company
      const otherOwnerships = await Owner.countDocuments({
        UserId: owner.UserId,
        OwnerShip: true,
        Active: true,
      });

      if (otherOwnerships === 0) {
        await User.findByIdAndUpdate(owner.UserId, { Role: "employee" });
      }

      const user = await User.findById(owner.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: owner.UserId,
      });

      res.status(200).json({
        success: true,
        Owner: owner,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new CompanyController();
