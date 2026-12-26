const Employee = require("../../models/Company/Roles/Employee");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");
const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const JoinRequest = require("../../models/Company/Company Requests/Join Request");
const LeaveRequest = require("../../models/Company/Company Requests/Leave Request");
const PromotionRequest = require("../../models/Company/Company Requests/Promotion Request");

class EmployeeController {
  // Add employee to company (from pending to employee)
  async addEmployee(req, res) {
    try {
      const { joinRequestId } = req.params;

      // Get and validate join request
      const joinRequest = await JoinRequest.findById(joinRequestId);
      if (!joinRequest) {
        return res
          .status(404)
          .json({ success: false, message: "Join request not found" });
      }
      if (joinRequest.Status !== "pending") {
        return res
          .status(400)
          .json({ success: false, message: "Join request already processed" });
      }

      // Create employee record
      const employee = await Employee.create({
        UserId: joinRequest.UserId,
        CompanyId: joinRequest.CompanyId,
        CompanyEmail: joinRequest.CompanyEmail,
        Occupation: joinRequest.Occupation,
        LinkedInProfile: joinRequest.LinkedInProfile,
        UserDescription: joinRequest.UserDescription,
        JoinApprovedBy: req.user._id, // Assuming superadmin is making this request
      });

      // Update join request status
      await JoinRequest.findByIdAndUpdate(joinRequestId, {
        Status: "approved",
        ApprovedBy: req.user._id,
      });

      // Update user role
      await User.findByIdAndUpdate(joinRequest.UserId, { Role: "employee" });

      // Add employee to company
      await Company.findByIdAndUpdate(joinRequest.CompanyId, {
        $addToSet: { Employees: employee._id },
      });

      // Get related data for response
      const user = await User.findById(joinRequest.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: joinRequest.UserId,
      });
      const company = await Company.findById(joinRequest.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: joinRequest.CompanyId,
      });

      res.status(201).json({
        success: true,
        Employee: employee,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Remove employee from company (to pending)
  async removeEmployee(req, res) {
    try {
      const { employeeId } = req.params;
      const { leaveReason } = req.body;

      // Get employee
      const employee = await Employee.findById(employeeId);
      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      // Create leave request
      const leaveRequest = await LeaveRequest.create({
        EmployeeId: employeeId,
        CompanyId: employee.CompanyId,
        LeaveReason: leaveReason,
        LeaveDate: new Date(),
        LeaveDuration: 0, // Permanent leave
        LeaveType: "permanent",
        Status: "approved",
        ApprovedBy: req.user._id,
      });

      // Update employee record
      const updatedEmployee = await Employee.findByIdAndUpdate(
        employeeId,
        {
          Active: false,
          LeaveRequest: leaveRequest._id,
          RemovedBy: req.user._id,
        },
        { new: true }
      );

      // Update user role
      await User.findByIdAndUpdate(employee.UserId, { Role: "pending" });

      // Remove employee from company
      await Company.findByIdAndUpdate(employee.CompanyId, {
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
        Employee: updatedEmployee,
        LeaveRequest: leaveRequest,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Archive employee (keep record but mark as inactive)
  async archiveEmployee(req, res) {
    try {
      const { employeeId } = req.params;

      const employee = await Employee.findByIdAndUpdate(
        employeeId,
        { Active: false },
        { new: true }
      );

      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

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
        Employee: employee,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Restore archived employee
  async restoreEmployee(req, res) {
    try {
      const { employeeId } = req.params;

      const employee = await Employee.findByIdAndUpdate(
        employeeId,
        { Active: true },
        { new: true }
      );

      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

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
        Employee: employee,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Permanently delete employee
  async deleteEmployee(req, res) {
    try {
      const { employeeId } = req.params;

      const employee = await Employee.findById(employeeId);
      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

      // Get related data for response before deletion
      const user = await User.findById(employee.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: employee.UserId,
      });
      const company = await Company.findById(employee.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: employee.CompanyId,
      });

      // Delete employee
      await Employee.findByIdAndDelete(employeeId);

      // Remove from company
      await Company.findByIdAndUpdate(employee.CompanyId, {
        $pull: { Employees: employeeId },
      });

      // Update user role if they're not an employee elsewhere
      const otherEmployments = await Employee.countDocuments({
        UserId: employee.UserId,
        Active: true,
      });

      if (otherEmployments === 0) {
        await User.findByIdAndUpdate(employee.UserId, { Role: "pending" });
      }

      res.status(200).json({
        success: true,
        Employee: employee,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
        message: "Employee permanently deleted",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update employee details
  async updateEmployeeDetails(req, res) {
    try {
      const { employeeId } = req.params;
      const updateData = req.body;

      const employee = await Employee.findByIdAndUpdate(
        employeeId,
        updateData,
        { new: true }
      );

      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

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
        Employee: employee,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // View employee details
  async getEmployeeDetails(req, res) {
    try {
      const { employeeId } = req.params;

      const employee = await Employee.findById(employeeId);
      if (!employee) {
        return res
          .status(404)
          .json({ success: false, message: "Employee not found" });
      }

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
        Employee: employee,
        User: user,
        UserInformation: userInformation,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all employees (with optional filters)
  async getAllEmployees(req, res) {
    try {
      const { companyId, active, page = 1, limit = 10 } = req.query;

      const query = {};
      if (companyId) query.CompanyId = companyId;
      if (active !== undefined) query.Active = active === "true";

      const employees = await Employee.find(query)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const count = await Employee.countDocuments(query);

      // Get related data for all employees
      const employeesWithDetails = await Promise.all(
        employees.map(async (employee) => {
          const user = await User.findById(employee.UserId).select("-Password");
          const userInformation = await UserInformation.findOne({
            UserId: employee.UserId,
          });
          const company = await Company.findById(employee.CompanyId);
          const companyInformation = await CompanyInformation.findOne({
            CompanyId: employee.CompanyId,
          });

          return {
            Employee: employee,
            User: user,
            UserInformation: userInformation,
            Company: company,
            CompanyInformation: companyInformation,
          };
        })
      );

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

  // Promote employee to owner
  async promoteEmployee(req, res) {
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

      // Add owner to company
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
}

module.exports = new EmployeeController();
