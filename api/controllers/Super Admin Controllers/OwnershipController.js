const Owner = require("../../models/Company/Roles/Owner");
const Employee = require("../../models/Company/Roles/Employee");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");
const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");

class OwnershipController {
  // Override ownership removal
  async overrideOwnershipRemoval(req, res) {
    try {
      const { ownerId } = req.params;

      // Get owner record
      const owner = await Owner.findById(ownerId);
      if (!owner) {
        return res
          .status(404)
          .json({ success: false, message: "Owner not found" });
      }

      // Remove owner from company
      await Company.findByIdAndUpdate(owner.CompanyId, {
        $pull: { Owners: ownerId },
      });

      // Update owner record
      const updatedOwner = await Owner.findByIdAndUpdate(
        ownerId,
        { Active: false, OwnerShip: false },
        { new: true }
      );

      // Update user role if they're not an owner elsewhere
      const otherOwnerships = await Owner.countDocuments({
        UserId: owner.UserId,
        OwnerShip: true,
        Active: true,
      });

      if (otherOwnerships === 0) {
        await User.findByIdAndUpdate(owner.UserId, { Role: "employee" });
      }

      // Get related data for response
      const user = await User.findById(owner.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: owner.UserId,
      });
      const company = await Company.findById(owner.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: owner.CompanyId,
      });

      res.status(200).json({
        success: true,
        Owner: updatedOwner,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
        message: "Ownership removed by admin override",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Promote employee to owner
  async promoteEmployeeToOwner(req, res) {
    try {
      const { employeeId } = req.params;
      const { occupation, linkedInProfile, userDescription } = req.body;

      // Get employee
      const employee = await Employee.findById(employeeId);
      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      // Create owner record
      const owner = await Owner.create({
        UserId: employee.UserId,
        CompanyId: employee.CompanyId,
        CompanyEmail: employee.CompanyEmail,
        Occupation: occupation || employee.Occupation,
        LinkedInProfile: linkedInProfile || employee.LinkedInProfile,
        UserDescription: userDescription || employee.UserDescription,
        OwnerShip: true,
      });

      // Create promotion request
      const promotionRequest = await PromotionRequest.create({
        EmployeeId: employeeId,
        CompanyId: employee.CompanyId,
        Motivation: "Promoted to owner by superadmin",
        Status: "approved",
        PromotedBy: req.user._id,
      });

      // Update employee record
      await Employee.findByIdAndUpdate(employeeId, {
        Active: false,
        PromotionRequest: promotionRequest._id,
        PromotionApprovedBy: req.user._id,
      });

      // Update user role
      await User.findByIdAndUpdate(employee.UserId, { Role: "owner" });

      // Add owner to company and remove employee
      await Company.findByIdAndUpdate(employee.CompanyId, {
        $addToSet: { Owners: owner._id },
        $pull: { Employees: employeeId },
      });

      // Get related data for response
      const user = await User.findById(employee.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: employee.UserId,
      });
      const company = await Company.findById(employee.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: employee.CompanyId,
      });

      res.status(200).json({
        success: true,
        Owner: owner,
        Employee: employee,
        PromotionRequest: promotionRequest,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Transfer ownership
  async transferOwnership(req, res) {
    try {
      const { fromOwnerId, toOwnerId } = req.params;

      // Validate owners
      const fromOwner = await Owner.findById(fromOwnerId);
      const toOwner = await Owner.findById(toOwnerId);

      if (!fromOwner || !toOwner) {
        return res
          .status(404)
          .json({ success: false, message: "Owner not found" });
      }

      if (fromOwner.CompanyId.toString() !== toOwner.CompanyId.toString()) {
        return res.status(400).json({
          success: false,
          message: "Owners must belong to the same company",
        });
      }

      // Transfer ownership
      await Owner.findByIdAndUpdate(fromOwnerId, { OwnerShip: false });
      await Owner.findByIdAndUpdate(toOwnerId, { OwnerShip: true });

      // Get updated owners
      const updatedFromOwner = await Owner.findById(fromOwnerId);
      const updatedToOwner = await Owner.findById(toOwnerId);

      // Get related data for response
      const fromUser = await User.findById(fromOwner.UserId).select(
        "-Password"
      );
      const fromUserInformation = await UserInformation.findOne({
        UserId: fromOwner.UserId,
      });
      const toUser = await User.findById(toOwner.UserId).select("-Password");
      const toUserInformation = await UserInformation.findOne({
        UserId: toOwner.UserId,
      });
      const company = await Company.findById(fromOwner.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: fromOwner.CompanyId,
      });

      res.status(200).json({
        success: true,
        FromOwner: updatedFromOwner,
        ToOwner: updatedToOwner,
        FromUser: fromUser,
        FromUserInformation: fromUserInformation,
        ToUser: toUser,
        ToUserInformation: toUserInformation,
        Company: company,
        CompanyInformation: companyInformation,
        message: "Ownership transferred successfully",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Remove owner (with majority vote override)
  async removeOwner(req, res) {
    try {
      const { ownerId } = req.params;
      const { reason } = req.body;

      // Get owner
      const owner = await Owner.findById(ownerId);
      if (!owner) {
        return res
          .status(404)
          .json({ success: false, message: "Owner not found" });
      }

      // Remove owner from company
      await Company.findByIdAndUpdate(owner.CompanyId, {
        $pull: { Owners: ownerId },
      });

      // Update owner record
      const updatedOwner = await Owner.findByIdAndUpdate(
        ownerId,
        { Active: false, OwnerShip: false },
        { new: true }
      );

      // Update user role if they're not an owner elsewhere
      const otherOwnerships = await Owner.countDocuments({
        UserId: owner.UserId,
        OwnerShip: true,
        Active: true,
      });

      if (otherOwnerships === 0) {
        await User.findByIdAndUpdate(owner.UserId, { Role: "employee" });
      }

      // Get related data for response
      const user = await User.findById(owner.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: owner.UserId,
      });
      const company = await Company.findById(owner.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: owner.CompanyId,
      });

      res.status(200).json({
        success: true,
        Owner: updatedOwner,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
        message: `Owner removed: ${reason}`,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get ownership details
  async getOwnershipDetails(req, res) {
    try {
      const { ownerId } = req.params;

      const owner = await Owner.findById(ownerId);
      if (!owner) {
        return res
          .status(404)
          .json({ success: false, message: "Owner not found" });
      }

      // Get related data for response
      const user = await User.findById(owner.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: owner.UserId,
      });
      const company = await Company.findById(owner.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: owner.CompanyId,
      });

      res.status(200).json({
        success: true,
        Owner: owner,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all owners (with optional filters)
  async getAllOwners(req, res) {
    try {
      const { companyId, active, ownership, page = 1, limit = 10 } = req.query;

      const query = {};
      if (companyId) query.CompanyId = companyId;
      if (active !== undefined) query.Active = active === "true";
      if (ownership !== undefined) query.OwnerShip = ownership === "true";

      const owners = await Owner.find(query)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const count = await Owner.countDocuments(query);

      // Get related data for all owners
      const ownersWithDetails = await Promise.all(
        owners.map(async (owner) => {
          const user = await User.findById(owner.UserId).select("-Password");
          const userInformation = await UserInformation.findOne({
            UserId: owner.UserId,
          });
          const company = await Company.findById(owner.CompanyId);
          const companyInformation = await CompanyInformation.findOne({
            CompanyId: owner.CompanyId,
          });

          return {
            Owner: owner,
            User: user,
            UserInformation: userInformation,
            Company: company,
            CompanyInformation: companyInformation,
          };
        })
      );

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

  // Demote owner to employee
  async demoteOwner(req, res) {
    try {
      const { ownerId } = req.params;
      const { occupation, companyEmail } = req.body;

      // Get owner
      const owner = await Owner.findById(ownerId);
      if (!owner) {
        return res
          .status(404)
          .json({ success: false, message: "Owner not found" });
      }

      // Create employee record
      const employee = await Employee.create({
        UserId: owner.UserId,
        CompanyId: owner.CompanyId,
        CompanyEmail: companyEmail || owner.CompanyEmail,
        Occupation: occupation || owner.Occupation,
        LinkedInProfile: owner.LinkedInProfile,
        UserDescription: owner.UserDescription,
        JoinApprovedBy: req.user._id,
      });

      // Update owner record
      await Owner.findByIdAndUpdate(ownerId, {
        Active: false,
        OwnerShip: false,
      });

      // Update user role
      await User.findByIdAndUpdate(owner.UserId, { Role: "employee" });

      // Add employee to company and remove owner
      await Company.findByIdAndUpdate(owner.CompanyId, {
        $addToSet: { Employees: employee._id },
        $pull: { Owners: ownerId },
      });

      // Get related data for response
      const user = await User.findById(owner.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: owner.UserId,
      });
      const company = await Company.findById(owner.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: owner.CompanyId,
      });

      res.status(200).json({
        success: true,
        Employee: employee,
        Owner: owner,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
        message: "Owner demoted to employee",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new OwnershipController();
