const Employee = require("../../models/Company/Roles/Employee");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");
const Company = require("../../models/Company/Company");

class PromotionController {
  async requestPromotion(req, res) {
    try {
      const CompanyId = req.params.companyId;
      const EmployeeId = req.params.employeeId;
      const { Motivation } = req.body;
      const employee = await Employee.findById(EmployeeId);
      if (!employee) {
        return res
          .status(404)
          .json({ message: "Employee not found in this company" });
      }

      const existingRequest = await PromotionRequest.findOne({
        EmployeeId: EmployeeId,
        CompanyId,
        Status: "pending",
      });

      if (existingRequest) {
        return res
          .status(400)
          .json({ message: "You already have a pending promotion request" });
      }

      const promotionRequest = new PromotionRequest({
        EmployeeId: EmployeeId,
        CompanyId,
        Motivation,
        Status: "pending",
        RequestDate: new Date(),
      });

      await promotionRequest.save();

      const company = await Company.findById(CompanyId);
      company.PromotionRequest.push(promotionRequest._id);
      await company.save();
      employee.PromotionRequest = promotionRequest._id;
      await employee.save();
      return res.status(201).json({
        message: "Promotion request submitted successfully",
        PromotionRequest: promotionRequest,
        Company: company,
        Employee: employee,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async viewPromotionStatus(req, res) {
    try {
      const CompanyId = req.params.companyId;
      const EmployeeId = req.params.employeeId;
      const promotionRequest = await PromotionRequest.findOne({
        EmployeeId,
        CompanyId,
      });

      if (!promotionRequest) {
        return res.status(200).json({ PromotionRequest: [] });
      }

      return res.status(200).json({
        message: "Promotion request status retrieved successfully",
        PromotionRequest: promotionRequest,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async cancelPromotionRequest(req, res) {
    try {
      const CompanyId = req.params.companyId;
      const EmployeeId = req.params.employeeId;

      const promotionRequest = await PromotionRequest.findOne({
        EmployeeId,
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
      const employee = await Employee.findById(EmployeeId);
      employee.PromotionRequest = null;
      await employee.save();
      return res.status(200).json({
        message: "Promotion request canceled successfully",
        PromotionRequest: promotionRequest,
        Company: company,
        Employee: employee,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new PromotionController();
