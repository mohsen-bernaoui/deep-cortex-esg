const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const User = require("../../models/User/User");
const LeaveRequest = require("../../models/Company/Company Requests/Leave Request");
const Owner = require("../../models/Company/Roles/Owner");
const Employee = require("../../models/Company/Roles/Employee");

class EmployeeLeaveController {
  // Manage employee leave requests (view, approve, reject, etc.)
  async fetchEmployeeLeaveRequests(req, res) {
    try {
      const { companyId, ownerId } = req.body;

      // Fetch company details
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Verify if the user is the owner
      const owner = await Owner.findOne({
        CompanyId: companyId,
        UserId: ownerId,
      });
      if (!owner) {
        return res
          .status(403)
          .send({ error: "Only company owners can manage leave requests" });
      }

      // Fetch leave requests for the company
      const leaveRequests = await LeaveRequest.find({ CompanyId: companyId })
        .populate("UserId")
        .populate("ApprovedBy");

      return res.status(200).send({
        message: "Leave requests fetched successfully",
        leaveRequests,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching leave requests",
        details: error.message,
      });
    }
  }

  // Handle employee leave approval or rejection by the owner
  async handleEmployeeLeave(req, res) {
    try {
      const { leaveRequestId, status, ownerId } = req.body;

      // Fetch the leave request details
      const leaveRequest = await LeaveRequest.findById(leaveRequestId)
        .populate("UserId")
        .populate("CompanyId");
      if (!leaveRequest) {
        return res.status(404).send({ error: "Leave request not found" });
      }

      // Check if the leave request status is already final
      if (leaveRequest.Status !== "pending") {
        return res
          .status(400)
          .send({ error: "Leave request is already processed" });
      }

      // Verify if the user making the request is the owner
      const company = await Company.findById(leaveRequest.CompanyId);
      const owner = await Owner.findOne({
        CompanyId: company._id,
        UserId: ownerId,
      });
      if (!owner) {
        return res
          .status(403)
          .send({ error: "Only company owners can approve/reject leave" });
      }

      // Update leave request status
      leaveRequest.Status = status;
      leaveRequest.StatusHistory.push({
        status: status,
        updatedBy: ownerId,
        timestamp: new Date(),
      });

      // If approved, set the final leave date
      if (status === "approved") {
        leaveRequest.FinalLeaveDate = new Date();
        leaveRequest.ApprovedBy = ownerId;
        const employee = await Employee.findOne({
          UserId: leaveRequest.UserId,
          CompanyId: leaveRequest.CompanyId,
        });
        if (!employee) {
          return res.status(404).send({ error: "Employee not found" });
        }
        employee.Active = false;
        employee.RemovedBy = ownerId;
        await employee.save();
        company.Employees.pull(employee._id);
        await company.save();
      }

      await leaveRequest.save();

      return res.status(200).send({
        message: `Leave request ${status} successfully`,
        leaveRequest,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while handling leave request",
        details: error.message,
      });
    }
  }

  // View employee leave status
  async viewEmployeeLeaveStatus(req, res) {
    try {
      const { userId, companyId } = req.body;

      // Fetch the leave requests of the employee
      const leaveRequests = await LeaveRequest.find({
        UserId: userId,
        CompanyId: companyId,
      })

      return res.status(200).send({
        message: "Leave status fetched successfully",
        leaveRequests,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching leave status",
        details: error.message,
      });
    }
  }

  // View employee leave history
  async viewEmployeeLeaveHistory(req, res) {
    try {
      const { userId, companyId } = req.body;

      // Fetch all leave requests of the employee (whether approved or rejected)
      const leaveHistory = await LeaveRequest.find({
        UserId: userId,
        CompanyId: companyId,
      })
        .populate("CompanyId")
        .populate("UserId")
        .populate("ApprovedBy");

      return res.status(200).send({
        message: "Leave history fetched successfully",
        leaveHistory,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching leave history",
        details: error.message,
      });
    }
  }

  // View all employee leave requests (owner can view all)
  async viewAllEmployeeLeaveRequests(req, res) {
    try {
      const { companyId, ownerId } = req.body;

      // Fetch company details
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Verify if the user is the owner
      const owner = await Owner.findOne({
        CompanyId: companyId,
        UserId: ownerId,
      });
      if (!owner) {
        return res
          .status(403)
          .send({ error: "Only company owners can view all leave requests" });
      }

      // Fetch all leave requests for the company
      const leaveRequests = await LeaveRequest.find({ CompanyId: companyId })
        .populate("UserId")
        .populate("ApprovedBy");

      return res.status(200).send({
        message: "All leave requests fetched successfully",
        leaveRequests,
      });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching all leave requests",
        details: error.message,
      });
    }
  }
}

module.exports = new EmployeeLeaveController();
