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
        JoinApprovedBy: ownerId._id,
        DateOfEmployment: new Date(),
      });

      await employee.save();
      company.Employees.push(employee._id);
      company.JoinRequest.pull(userRequest._id);
      await company.save();

      // Update join request status to approved
      userRequest.Status = "approved";
      userRequest.ApprovedBy = ownerId._id;
      await userRequest.save();
      user.Role = "employee";
      user.Company = companyId;
      await user.save();
      res.status(200).send({ Company: company, Employee: employee });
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

      // Combine employee data with user information
      const employeeDetails = {
        employee,
        employeeInformation,
      };
      return res.status(200).send({ EmployeeDetails: employeeDetails });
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
      const employee = await Employee.findOne({
        UserId: userId,
        CompanyId: companyId,
      });

      if (!company.Employees.includes(employee._id)) {
        return res
          .status(400)
          .send({ error: "User is not an employee of this company" });
      }

      if (!company.Owners.includes(ownerId)) {
        return res
          .status(403)
          .send({ error: "Only company owners can remove employees" });
      }
      company.Employees.pull(employee._id);
      await company.save();

      employee.Active = false;
      employee.RemovedBy = ownerId;
      await employee.save();

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }
      const joinRequests = await JoinRequest.find({
        CompanyId: companyId,
        UserId: employee.UserId,
        Status: "pending",
      });
      joinRequests.Status = "rejected";
      joinRequests.RejectedBy = ownerId;
      await joinRequests.save();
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
      const companyId = req.params.companyId;

      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      const company = await Company.findById(companyId);

      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }
      const Employees = await Employee.find({
        CompanyId: companyId,
        RemovedBy: { $exists: false },
      });
      if (!Employees) {
        return res.status(404).send({ error: "Employees not found" });
      }

      // Create an array of promises to fetch user information for each employee
      const employeeInfoPromises = Employees.map(async (employee) => {
        const userInfo = await UserInformation.findOne({
          UserId: employee.UserId,
        });
        if (!userInfo) {
          return {
            error: `User information not found for employee with UserId ${employee.UserId}`,
          };
        }
        return { employee, userInfo }; // Combine employee data with user info
      });

      // Wait for all user information to be fetched
      const employeeDetails = await Promise.all(employeeInfoPromises);
      
      // Filter out employees with errors (in case any UserInformation was not found)
      const validEmployeeDetails = employeeDetails.filter(
        (detail) => !detail.error
      );
      return res.status(200).send({ validEmployeeDetails });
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
      const companyId = req.params.companyId;

      // Validate the company ID
      if (!mongoose.isValidObjectId(companyId)) {
        return res.status(400).send({ error: "Invalid company ID" });
      }

      // Find the company by ID
      const company = await Company.findById(companyId);

      // Check if the company exists
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      // Find all JoinRequests by their IDs stored in the company.JoinRequest array
      const joinRequests = await JoinRequest.find({
        _id: { $in: company.JoinRequest },
      });
      // get user information for each join request
      const userIds = joinRequests.map((request) => request.UserId);
      const userInformation = await UserInformation.find({
        UserId: { $in: userIds },
      });

      // If no join requests are found, send an empty array
      if (!joinRequests || joinRequests.length === 0) {
        return res.status(200).send({ JoinRequest: [] });
      }

      // Send the response with all the found join requests and user information
      return res
        .status(200)
        .send({ JoinRequest: joinRequests, UserInformation: userInformation });
    } catch (error) {
      res.status(500).send({
        error: "Error while fetching join requests",
        details: error.message,
      });
    }
  }
}

module.exports = new EmployeeController();
