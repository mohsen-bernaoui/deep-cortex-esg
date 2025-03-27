const Notification = require("../../models/Communication/Notifactions");
const Company = require("../../models/Company/Company");
const LeaveRequest = require("../../models/Company/Company Requests/Leave Request");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");

class LeaveController {
  async applyLeave(req, res) {
    const {
      UserId,
      CompanyId,
      LeaveReason,
      LeaveDate,
      LeaveDuration,
      LeaveType,
      Comments,
    } = req.body;

    try {
      const user = await User.findById(UserId);
      const company = await Company.findById(CompanyId);

      if (!user || !company) {
        return res.status(404).json({ message: "User or company not found" });
      }

      const joinDate = user.DateOfEmployment;
      const currentDate = new Date();

      const timeDifference = (currentDate - joinDate) / (1000 * 3600);
      if (timeDifference < 24) {
        return res.status(400).json({
          message: "You can only apply for leave after 24 hours of joining",
        });
      }
      const leaveRequest = new LeaveRequest({
        UserId,
        CompanyId,
        LeaveReason,
        LeaveDate,
        LeaveDuration,
        LeaveType,
        Comments: {
          UserId: UserId,
          Comment: Comments,
        },
        Status: "pending",
      });

      await leaveRequest.save();

      company.LeaveRequest.push(leaveRequest._id);
      await company.save();

      const owners = company.Owners;
      for (const ownerId of owners) {
        const owner = await Owner.findById(ownerId);
        if (owner) {
          await Notification.create({
            UserId: owner.UserId,
            CompanyId: CompanyId,
            Message: `${user.Firstname} ${user.Lastname} has applied for leave.`,
            Type: "leave",
            Status: "unread",
          });
        }
      }

      return res
        .status(201)
        .json({ message: "Leave request applied successfully", leaveRequest });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async leaveCompany(req, res) {
    const { UserId, CompanyId, LeaveReason } = req.body;

    try {
      const user = await User.findById(UserId);
      const company = await Company.findById(CompanyId);

      if (!user || !company) {
        return res.status(404).json({ message: "User or company not found" });
      }

      const leaveRequest = new LeaveRequest({
        UserId,
        CompanyId,
        LeaveReason,
        LeaveDate: new Date(),
        LeaveDuration: 0,
        LeaveType: "permanent",
        Status: "pending",
      });

      await leaveRequest.save();

      company.LeaveRequest.push(leaveRequest._id);
      await company.save();

      const owners = company.Owners;
      for (const ownerId of owners) {
        const owner = await Owner.findById(ownerId);
        if (owner) {
          await Notification.create({
            UserId: owner.UserId,
            Message: `${user.Firstname} ${user.Lastname} has requested to leave the company.`,
            Type: "leave",
            CompanyId: CompanyId,
            Status: "unread",
          });
        }
      }
      company.Employees = company.Employees.filter(
        (employeeId) => employeeId.toString() !== UserId.toString()
      );

      await company.save();

      await Employee.findOneAndDelete({ UserId, CompanyId });

      user.Company = null;
      user.Role = "pending";
      await user.save();

      return res.status(201).json({
        message: "Leave request for company departure created",
        leaveRequest,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async viewLeaveStatus(req, res) {
    const { UserId, CompanyId } = req.params;

    try {
      const leaveRequest = await LeaveRequest.findOne({ UserId, CompanyId })
        .populate("CompanyId")
        .populate("UserId");

      if (!leaveRequest) {
        return res.status(404).json({ message: "Leave request not found" });
      }

      return res.status(200).json({ leaveRequest });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async cancelLeave(req, res) {
    const { LeaveRequestId } = req.params;

    try {
      const leaveRequest = await LeaveRequest.findById(LeaveRequestId);

      if (!leaveRequest) {
        return res.status(404).json({ message: "Leave request not found" });
      }

      await leaveRequest.remove();

      const company = await Company.findById(leaveRequest.CompanyId);
      if (company) {
        company.LeaveRequest = company.LeaveRequest.filter(
          (request) => request.toString() !== LeaveRequestId
        );
        await company.save();
      }

      return res
        .status(200)
        .json({ message: "Leave request cancelled successfully" });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new LeaveController();
