const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const Employee = require("../../models/Company/Roles/Employee");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");
const Owner = require("../../models/Company/Roles/Owner");

class PromotionController {
  // Handle employee promotion request approval
  async handlePromotionRequest(req, res) {
    try {
      const { promotionRequestId, ownerId, action } = req.body;

      // Find the promotion request
      const promotionRequest = await PromotionRequest.findById(
        promotionRequestId
      );
      if (!promotionRequest) {
        return res.status(404).send({ error: "Promotion request not found" });
      }

      // Get the company for this promotion request
      const company = await Company.findById(promotionRequest.CompanyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Find the owner handling this promotion request
      const owner = await Owner.findById(ownerId);
      if (!owner || !owner.OwnerShip || !owner.Active) {
        return res
          .status(403)
          .send({ error: "Only active owners can handle promotion requests" });
      }

      // Check if the owner belongs to the company
      if (!company.Owners.includes(owner._id)) {
        return res
          .status(403)
          .send({ error: "Owner does not belong to this company" });
      }

      // Handle the promotion request action (approve or reject)
      if (action === "approve") {
        // Approve promotion
        promotionRequest.Status = "approved";
        promotionRequest.PromotedBy = owner._id;

        // Find the employee to promote
        const employee = await Employee.findById(promotionRequest.EmployeeId);
        if (!employee) {
          return res.status(404).send({ error: "Employee not found" });
        }

        // Promote employee by updating their ownership status
        const employeeOwner = await Owner.findOne({
          UserId: employee.UserId,
          CompanyId: promotionRequest.CompanyId,
        });
        if (employeeOwner) {
          return res
            .status(400)
            .send({ error: "Employee is already an owner" });
        }

        // Add employee as an owner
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

        // Update the company's owners list
        company.Owners.push(newOwner._id);
        await company.save();
      } else if (action === "reject") {
        // Reject promotion
        promotionRequest.Status = "rejected";
        promotionRequest.RejectedBy = owner._id;
      } else {
        return res
          .status(400)
          .send({ error: "Invalid action. Use 'approve' or 'reject'." });
      }

      // Save the promotion request after approval/rejection
      await promotionRequest.save();

      return res.status(200).send({
        message: "Promotion request processed successfully",
        promotionRequest,
      });
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while processing the promotion request",
        details: error.message,
      });
    }
  }

  // View promotion request details
  async viewPromotionRequest(req, res) {
    try {
      const { promotionRequestId } = req.params;

      const promotionRequest = await PromotionRequest.findById(
        promotionRequestId
      ).populate("EmployeeId CompanyId");
      if (!promotionRequest) {
        return res.status(404).send({ error: "Promotion request not found" });
      }

      return res.status(200).send(promotionRequest);
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching promotion request details",
        details: error.message,
      });
    }
  }

  // View promotion request list for the company
  async viewPromotionRequestList(req, res) {
    try {
      const { companyId } = req.params;

      // Get all promotion requests for the company
      const promotionRequests = await PromotionRequest.find({
        CompanyId: companyId,
      }).populate("EmployeeId");
      if (!promotionRequests || promotionRequests.length === 0) {
        return res
          .status(404)
          .send({ error: "No promotion requests found for this company" });
      }

      return res.status(200).send(promotionRequests);
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching promotion requests",
        details: error.message,
      });
    }
  }

  // View promotion request status
  async viewPromotionStatus(req, res) {
    try {
      const { promotionRequestId } = req.params;

      const promotionRequest = await PromotionRequest.findById(
        promotionRequestId
      );
      if (!promotionRequest) {
        return res.status(404).send({ error: "Promotion request not found" });
      }

      return res.status(200).send({ status: promotionRequest.Status });
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching promotion status",
        details: error.message,
      });
    }
  }
}

module.exports = new PromotionController();
