const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const Employee = require("../../models/Company/Roles/Employee");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");

class PromotionController {
  // GET /owner/promotion-requests/:companyId
  async viewPromotionRequestList(req, res) {
    try {
      const { companyId } = req.params;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).json({ error: "Invalid company ID" });
      }

      const promotionRequests = await PromotionRequest.find({ CompanyId: companyId })
        .populate({ path: "EmployeeId", populate: { path: "UserId", model: "User" } })
        .lean();

      return res.status(200).json(promotionRequests);
    } catch (error) {
      return res.status(500).json({
        error: "An error occurred while fetching promotion requests",
        details: error.message,
      });
    }
  }

  // GET /owner/promotion-requests/request/:requestId
  async viewPromotionRequest(req, res) {
    try {
      const { requestId } = req.params;

      if (!mongoose.isValidObjectId(requestId)) {
        return res.status(400).json({ error: "Invalid request ID" });
      }

      const promotionRequest = await PromotionRequest.findById(requestId)
        .populate({ path: "EmployeeId", populate: { path: "UserId", model: "User" } })
        .populate("CompanyId")
        .lean();

      if (!promotionRequest) {
        return res.status(404).json({ error: "Promotion request not found" });
      }

      return res.status(200).json(promotionRequest);
    } catch (error) {
      return res.status(500).json({
        error: "An error occurred while fetching promotion request details",
        details: error.message,
      });
    }
  }

  // POST /owner/promotion-requests/:requestId/approve
  // Body: { companyId, ownerId }
  async approvePromotionRequest(req, res) {
    try {
      const { requestId } = req.params;
      const { companyId, ownerId } = req.body;

      if (!mongoose.isValidObjectId(requestId)) {
        return res.status(400).json({ error: "Invalid request ID" });
      }

      const promotionRequest = await PromotionRequest.findById(requestId);
      if (!promotionRequest) {
        return res.status(404).json({ error: "Promotion request not found" });
      }

      if (promotionRequest.Status !== "pending") {
        return res.status(400).json({ error: "This promotion request has already been processed" });
      }

      const company = await Company.findById(companyId || promotionRequest.CompanyId);
      if (!company) {
        return res.status(404).json({ error: "Company not found" });
      }

      const owner = await Owner.findOne({ UserId: ownerId, CompanyId: company._id, Active: true });
      if (!owner) {
        return res.status(403).json({ error: "Only active owners can approve promotion requests" });
      }

      const employee = await Employee.findById(promotionRequest.EmployeeId);
      if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
      }

      const existingOwner = await Owner.findOne({
        UserId: employee.UserId,
        CompanyId: promotionRequest.CompanyId,
        Active: true,
      });
      if (existingOwner) {
        return res.status(400).json({ error: "Employee is already an owner" });
      }

      // Create new owner record
      const newOwner = new Owner({
        UserId: employee.UserId,
        CompanyId: promotionRequest.CompanyId,
        Occupation: employee.Occupation,
        LinkedInProfile: employee.LinkedInProfile,
        UserDescription: employee.UserDescription,
        DateOfEmployment: employee.DateOfEmployment,
        PromotionApprovedBy: owner._id,
        OwnerShip: false,
      });
      await newOwner.save();

      company.Owners.push(newOwner._id);
      await company.save();

      // Update user role
      await User.findByIdAndUpdate(employee.UserId, { Role: "owner" });

      promotionRequest.Status = "approved";
      promotionRequest.PromotedBy = owner._id;
      await promotionRequest.save();

      return res.status(200).json({
        message: "Promotion request approved",
        promotionRequest,
      });
    } catch (error) {
      return res.status(500).json({
        error: "An error occurred while approving the promotion request",
        details: error.message,
      });
    }
  }

  // POST /owner/promotion-requests/:requestId/reject
  // Body: { companyId, ownerId, reason? }
  async rejectPromotionRequest(req, res) {
    try {
      const { requestId } = req.params;
      const { companyId, ownerId, reason } = req.body;

      if (!mongoose.isValidObjectId(requestId)) {
        return res.status(400).json({ error: "Invalid request ID" });
      }

      const promotionRequest = await PromotionRequest.findById(requestId);
      if (!promotionRequest) {
        return res.status(404).json({ error: "Promotion request not found" });
      }

      if (promotionRequest.Status !== "pending") {
        return res.status(400).json({ error: "This promotion request has already been processed" });
      }

      const owner = await Owner.findOne({
        UserId: ownerId,
        CompanyId: companyId || promotionRequest.CompanyId,
        Active: true,
      });
      if (!owner) {
        return res.status(403).json({ error: "Only active owners can reject promotion requests" });
      }

      promotionRequest.Status = "rejected";
      promotionRequest.RejectedBy = owner._id;
      if (reason) promotionRequest.Motivation = reason;
      await promotionRequest.save();

      return res.status(200).json({
        message: "Promotion request rejected",
        promotionRequest,
      });
    } catch (error) {
      return res.status(500).json({
        error: "An error occurred while rejecting the promotion request",
        details: error.message,
      });
    }
  }
}

module.exports = new PromotionController();
