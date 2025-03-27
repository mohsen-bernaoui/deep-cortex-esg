const User = require("../../models/User/User");
const Employee = require("../../models/Company/Roles/Employee");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");
const Company = require("../../models/Company/Company");
const Notification = require("../../models/Communication/Notifactions");

class PromotionController {
  async requestPromotion(req, res) {
    const { UserId, CompanyId } = req.body;

    try {
      const user = await User.findById(UserId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const employee = await Employee.findOne({ UserId, CompanyId });
      if (!employee) {
        return res
          .status(404)
          .json({ message: "Employee not found in this company" });
      }

      const existingRequest = await PromotionRequest.findOne({
        UserId,
        CompanyId,
        Status: "pending",
      });

      if (existingRequest) {
        return res
          .status(400)
          .json({ message: "You already have a pending promotion request" });
      }

      const promotionRequest = new PromotionRequest({
        UserId,
        CompanyId,
        Status: "pending",
        RequestDate: new Date(),
      });

      await promotionRequest.save();

      const company = await Company.findById(CompanyId);
      company.PromotionRequest.push(promotionRequest._id);
      await company.save();

      const owners = company.Owners;
      for (const ownerId of owners) {
        const owner = await User.findById(ownerId);
        if (owner) {
          await Notification.create({
            UserId: owner._id,
            Message: `${user.Email} has requested to be promoted to an owner.`,
            Type: "promotion",
            CompanyId: CompanyId,
            Status: "unread",
          });
        }
      }

      return res.status(201).json({
        message: "Promotion request submitted successfully",
        promotionRequest,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async viewPromotionStatus(req, res) {
    const { UserId, CompanyId } = req.body;

    try {
      const promotionRequest = await PromotionRequest.findOne({
        UserId,
        CompanyId,
      });

      if (!promotionRequest) {
        return res.status(404).json({ message: "No promotion request found" });
      }

      return res.status(200).json({
        message: "Promotion request status retrieved successfully",
        status: promotionRequest.Status,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async cancelPromotionRequest(req, res) {
    const { UserId, CompanyId } = req.body;

    try {
      const promotionRequest = await PromotionRequest.findOne({
        UserId,
        CompanyId,
      });

      if (!promotionRequest) {
        return res.status(404).json({ message: "No promotion request found" });
      }

      if (promotionRequest.Status !== "pending") {
        return res
          .status(400)
          .json({ message: "Only pending requests can be canceled" });
      }

      await PromotionRequest.deleteOne({ _id: promotionRequest._id });

      const company = await Company.findById(CompanyId);
      company.PromotionRequest = company.PromotionRequest.filter(
        (requestId) => requestId.toString() !== promotionRequest._id.toString()
      );
      await company.save();

      return res.status(200).json({
        message: "Promotion request canceled successfully",
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new PromotionController();
