const Company = require("../../models/Company/Company");
const LeaveRequest = require("../../models/Company/Company Requests/Leave Request");
const Employee = require("../../models/Company/Roles/Employee");
const User = require("../../models/User/User");

class LeaveController {
  async applyLeave(req, res) {
    try {
      const { LeaveReason, LeaveDate, LeaveDuration, LeaveType, Comments } =
        req.body;
      const CompanyId = req.params.companyId;
      const EmployeeId = req.params.employeeId;

      const company = await Company.findById(CompanyId);

      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }

      const leaveRequest = new LeaveRequest({
        EmployeeId: EmployeeId,
        CompanyId,
        LeaveReason,
        LeaveDate,
        LeaveDuration,
        LeaveType,
        Comments: {
          EmployeeId: EmployeeId,
          Comment: Comments,
        },
        Status: "pending",
      });

      await leaveRequest.save();

      company.LeaveRequest.push(leaveRequest._id);
      await company.save();
      const employee = await Employee.findById(EmployeeId);
      employee.LeaveRequest.push(leaveRequest._id);
      await employee.save();

      return res.status(200).json({
        message: "Leave request applied successfully",
        LeaveRequest: leaveRequest,
        Employee: employee,
        Company: company,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async leaveCompany(req, res) {
    try {
      const CompanyId = req.params.companyId;
      const EmployeeId = req.params.employeeId;

      const { LeaveReason, Comments, Email } = req.body;

      const user = await User.findOne({ Email });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const company = await Company.findById(CompanyId);

      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }

      const leaveRequest = new LeaveRequest({
        EmployeeId: EmployeeId,
        CompanyId,
        LeaveReason,
        LeaveDate: new Date(),
        FinalLeaveDate: new Date(),
        LeaveDuration: 0,
        LeaveType: "permanent",
        Status: "pending",
        Comments: {
          EmployeeId: EmployeeId,
          Comment: Comments,
        },
      });

      await leaveRequest.save();

      company.LeaveRequest.push(leaveRequest._id);

      company.Employees = company.Employees.filter(
        (employeeId) => employeeId.toString() !== EmployeeId.toString()
      );

      await company.save();

      const employee = await Employee.findOne({ _id: EmployeeId });
      employee.Active = false;
      await employee.save();

      user.Company.pull(CompanyId);
      user.Role = "pending";
      user.LastLogin = new Date();
      await user.save();

      return res.status(201).json({
        message: "Leave request for company departure created",
        LeaveRequest: leaveRequest,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async viewLeaveStatus(req, res) {
    try {
      const LeaveRequestId = req.params.leaverequestId;

      const leaveRequest = await LeaveRequest.findById(LeaveRequestId);

      if (!leaveRequest) {
        return res.status(404).json({ message: "Leave request not found" });
      }

      return res.status(200).json({ LeaveRequest: leaveRequest });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async cancelLeave(req, res) {
    try {
      const LeaveRequestId = req.params.leaverequestId;

      const leaveRequest = await LeaveRequest.findById(LeaveRequestId);

      if (!leaveRequest) {
        return res.status(404).json({ message: "Leave request not found" });
      }

      const company = await Company.findById(leaveRequest.CompanyId);
      if (company) {
        company.LeaveRequest = company.LeaveRequest.filter(
          (request) => request.toString() !== LeaveRequestId
        );
        await company.save();
      }
      const employee = await Employee.findById(leaveRequest.EmployeeId);
      if (employee) {
        employee.LeaveRequest = employee.LeaveRequest.filter(
          (request) => request.toString() !== LeaveRequestId
        );
        await employee.save();
      }
      await LeaveRequest.deleteOne({ _id: LeaveRequestId });

      return res.status(200).json({
        message: "Leave request cancelled successfully",
        Company: company,
        Employee: employee,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new LeaveController();
