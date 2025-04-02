const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const JoinRequest = require("../../models/Company/Company Requests/Join Request");
const User = require("../../models/User/User");
const mongoose = require("mongoose");
class PendingController {
  async joinCompany(req, res) {
    const {
      companyId,
      userDescription,
      occupation,
      linkedInProfile,
      companyEmail,
    } = req.body;
    const userId = req.params.id;
    if (
      !mongoose.isValidObjectId(companyId) ||
      !mongoose.isValidObjectId(userId)
    ) {
      return res.status(400).send({ error: "Invalid company or user ID" });
    }

    if (!userDescription || !occupation) {
      return res
        .status(400)
        .send({ error: "User description and occupation are required" });
    }

    try {
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).send({ error: "Company not found" });
      }

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }
      if (company.Employees.includes(userId)) {
        return res.status(400).send({
          error: "User is already an employee of the company",
        });
      }
      const existingRequest = await JoinRequest.findOne({
        UserId: userId,
        CompanyId: companyId,
      });
      if (existingRequest) {
        return res
          .status(400)
          .send({ error: "User has already requested to join this company" });
      }
      let validatedLinkedInProfile = linkedInProfile;
      if (validatedLinkedInProfile === "") {
        validatedLinkedInProfile = null; // Set to null or a default value
      }
      const newJoinRequest = new JoinRequest({
        UserId: userId,
        CompanyId: companyId,
        CompanyEmail: companyEmail,
        Occupation: occupation,
        LinkedInProfile: validatedLinkedInProfile,
        UserDescription: userDescription,
        Status: "pending",
      });

      await newJoinRequest.save();

      company.JoinRequest.push(newJoinRequest._id);
      await company.save();

      res.status(200).send({
        JoinRequest: newJoinRequest,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to process the join request",
        details: error.message,
      });
    }
  }

  async cancelRequest(req, res) {
    const { id, companyid } = req.params;
    const userId = id;
    const companyId = companyid;

    if (
      !mongoose.isValidObjectId(userId) ||
      !mongoose.isValidObjectId(companyId)
    ) {
      return res.status(400).send({ error: "Invalid company or user ID" });
    }

    try {
      const joinRequest = await JoinRequest.findOneAndDelete({
        UserId: userId,
        CompanyId: companyId,
      });

      if (!joinRequest) {
        return res.status(404).send({ error: "Join request not found" });
      }

      await Company.findByIdAndUpdate(companyId, {
        $pull: { JoinRequest: joinRequest._id },
      });

      const userjoinRequest = await JoinRequest.findById(userId);

      if (!userjoinRequest) {
        return res.status(200).send({ JoinRequest: {} });
      }
      res.status(200).send({ JoinRequest: userjoinRequest || {} });
    } catch (error) {
      res.status(500).send({
        error: "Failed to cancel join request",
        details: error.message,
      });
    }
  }

  async viewRequest(req, res) {
    const id = req.params.id;

    const userId = id;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).send({ error: "Invalid user ID" });
    }

    try {
      // Fetch the JoinRequest associated with the userId
      const joinRequest = await JoinRequest.find({
        UserId: userId,
      });

      // If no joinRequest is found, return an empty response or appropriate error
      if (!joinRequest) {
        return res.status(200).send({
          JoinRequest: {},
          CompanyInformation: {},
        });
      }
      const companyIds = joinRequest.map((request) => request.CompanyId);

      // Fetch the CompanyInformation associated with the joinRequest
      const companyInformation = await CompanyInformation.find({
        CompanyId: { $in: companyIds },
      });

      // Send the response with both JoinRequest and CompanyInformation
      res.status(200).send({
        JoinRequest: joinRequest || {},
        CompanyInformation: companyInformation || {},
      });
    } catch (error) {
      // Handle any other errors
      res.status(500).send({
        error: "Failed to fetch join request",
        details: error.message,
      });
    }
  }

  async viewRequestForCompany(req, res) {
    const id = req.params.id;

    const userId = id;
    console.log(
      "🚀 ~ PendingController ~ viewRequestForCompany ~ userId:",
      userId
    );

    const companyId = req.params.companyid;
    console.log(
      "🚀 ~ PendingController ~ viewRequestForCompany ~ companyId:",
      companyId
    );

    if (
      !mongoose.isValidObjectId(userId) ||
      !mongoose.isValidObjectId(companyId)
    ) {
      return res.status(400).send({ error: "Invalid company or user ID" });
    }

    try {
      const joinRequest = await JoinRequest.findOne({
        UserId: userId,
        CompanyId: companyId,
      });
      if (!joinRequest) {
        return res.status(200).send({ JoinRequest: {} });
      }
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: companyId,
      });

      res.status(200).send({
        JoinRequest: joinRequest,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch join request",
        details: error.message,
      });
    }
  }
}

module.exports = new PendingController();
