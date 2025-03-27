const mongoose = require("mongoose");
const Company = require("../../models/Company/Company");
const User = require("../../models/User/User");
const JoinRequest = require("../../models/Company/Company Requests/Join Request");
const Employee = require("../../models/Company/Roles/Employee");
const Owner = require("../../models/Company/Roles/Owner");
const UserInformation = require("../../models/User/User Information");

class EmployeeController {
  // Add employee to company (only owner can accept)
  async addEmployee(req, res) {
    try {
      const { ownerId, userId, companyId } = req.body;

      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const ownerExists = await Owner.findOne({
        CompanyId: companyId,
        UserId: ownerId,
      });
      if (!ownerExists) {
        return res
          .status(403)
          .send({ error: "Only company owners can accept employees" });
      }

      if (!company.Owners.includes(ownerId)) {
        return res
          .status(403)
          .send({ error: "Only company owners can accept employees" });
      }
      if (company.Employees.includes(userId)) {
        return res
          .status(400)
          .send({ error: "User is already an employee of the company" });
      }

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }

      const userRequest = await JoinRequest.findOne({
        UserId: userId,
        CompanyId: companyId,
      });
      if (!userRequest || userRequest.Status !== "pending") {
        return res.status(404).send({
          error: "User's join request not found or already processed",
        });
      }

      // Create employee from join request details
      const employee = new Employee({
        UserId: userId,
        CompanyId: companyId,
        CompanyEmail: userRequest.CompanyEmail,
        Occupation: userRequest.Occupation,
        LinkedInProfile: userRequest.LinkedInProfile,
        UserDescription: userRequest.UserDescription,
        JoinApprovedBy: ownerExists._id,
        DateOfEmployment: new Date(),
      });

      await employee.save();
      company.Employees.push(employee._id);
      company.JoinRequest.pull(userRequest._id);
      await company.save();

      // Update join request status to approved
      userRequest.Status = "approved";
      userRequest.ApprovedBy = ownerExists._id;
      await userRequest.save();

      const users = await User.find({ _id: { $in: company.Employees } });

      res.status(200).send({ company, users });
    } catch (error) {
      res
        .status(500)
        .send({ error: "Failed to add employee", details: error.message });
    }
  }

  // Reject an employee from joining (only owner can reject)
  async rejectEmployee(req, res) {
    try {
      const { ownerId, userId, companyId } = req.body;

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
          .send({ error: "Only company owners can reject employees" });
      }

      // Find and remove the user request from JoinRequest
      const userRequestIndex = company.JoinRequest.findIndex(
        (req) => req.UserId.toString() === userId.toString()
      );
      if (userRequestIndex !== -1) {
        company.JoinRequest.pull(company.JoinRequest[userRequestIndex]);
        await company.save();

        const userRequest = await JoinRequest.findOne({
          UserId: userId,
          CompanyId: companyId,
        });
        if (!userRequest) {
          return res
            .status(404)
            .send({ error: "User's join request not found" });
        }
        userRequest.Status = "rejected";
        userRequest.RejectedBy = owner._id;
        await userRequest.save();

        const users = await User.find({ _id: { $in: company.Employees } });
        res.status(200).send({ company, users });
      } else {
        return res.status(404).send({ error: "User join request not found" });
      }

      return res.status(404).send({ error: "User join request not found" });
    } catch (error) {
      res.status(500).send({
        error: "Error while rejecting employee",
        details: error.message,
      });
    }
  }

  // View employee details
  async getEmployeeDetails(req, res) {
    try {
      const { userId, companyId } = req.body;

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).send({ error: "Invalid employee ID" });
      }

      const employee = await Employee.findOne({
        UserId: userId,
        CompanyId: companyId,
      });
      if (!employee) {
        return res.status(404).send({ error: "Employee not found" });
      }

      const employeeInformation = await UserInformation.findOne({
        UserId: userId,
      });
      if (!employeeInformation) {
        return res
          .status(404)
          .send({ error: "Employee information not found" });
      }

      return res.status(200).send({ employee, employeeInformation });
    } catch (error) {
      res.status(500).send({
        error: "Failed to get employee details",
        details: error.message,
      });
    }
  }

  // Remove employee from company
  async removeEmployee(req, res) {
    try {
      const { ownerId, userId, companyId } = req.body;

      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      if (!company.Employees.includes(userId)) {
        return res
          .status(400)
          .send({ error: "User is not an employee of this company" });
      }

      if (!company.Owners.includes(ownerId)) {
        return res
          .status(403)
          .send({ error: "Only company owners can remove employees" });
      }
      company.Employees.pull(userId);
      await company.save();

      const employee = await Employee.findOne({
        UserId: userId,
        CompanyId: companyId,
      });
      if (!employee) {
        return res.status(404).send({ error: "Employee not found" });
      }
      employee.Active = false;
      employee.RemovedBy = ownerId;
      await employee.save();

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }

      user.Company = null;
      user.Role = "pending";
      await user.save();

      res
        .status(200)
        .send({ message: "Employee removed from company", company });
    } catch (error) {
      res
        .status(500)
        .send({ error: "Failed to remove employee", details: error.message });
    }
  }

  // View company employees
  async viewCompanyEmployees(req, res) {
    try {
      const { companyId } = req.params;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      const company = await Company.findById(companyId);

      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const Employees = await Employee.find({ CompanyId: companyId });
      if (!Employees) {
        return res.status(404).send({ error: "Employees not found" });
      }
      const EmployeeInformation = await UserInformation.find({
        UserId: Employees.UserId,
      });
      if (!EmployeeInformation) {
        return res
          .status(404)
          .send({ error: "Employee Information not found" });
      }

      return res.status(200).send({ Employees, EmployeeInformation });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching employees",
        details: error.message,
      });
    }
  }

  // View join requests
  async viewJoinRequests(req, res) {
    try {
      const { companyId } = req.params;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const JoinRequests = await JoinRequest.find(company.JoinRequest);
      if (!JoinRequests) {
        return res.status(404).send({ error: "Join requests not found" });
      }
      return res.status(200).send({ JoinRequests });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching join requests",
        details: error.message,
      });
    }
  }
}

module.exports = new EmployeeController();
