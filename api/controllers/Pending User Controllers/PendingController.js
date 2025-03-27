const Company = require("../../models/Company/Company");
const JoinRequest = require("../../models/Company/Company Requests/Join Request");
const User = require("../../models/User/User");

class PendingController {
  async joinCompany(req, res) {
    const { companyId, userId, userDescription, occupation, linkedInProfile,companyEmail } =
      req.body;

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

      if (company.Pendings.includes(userId)) {
        return res
          .status(400)
          .send({ error: "User is already an Pending of this company" });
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

      const newJoinRequest = new JoinRequest({
        UserId: userId,
        CompanyId: companyId,
        CompanyEmail: companyEmail,
        Occupation: occupation,
        LinkedInProfile: linkedInProfile,
        UserDescription: userDescription,
        Status: "pending",
      });

      await newJoinRequest.save();

      company.JoinRequest.push(newJoinRequest._id);
      await company.save();

      res.status(200).send({
        message: "User has successfully requested to join the company",
        joinRequest: newJoinRequest,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to process the join request",
        details: error.message,
      });
    }
  }

  async cancelRequest(req, res) {
    const { userId, companyId } = req.body;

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

      res.status(200).send({ message: "Join request canceled successfully" });
    } catch (error) {
      res.status(500).send({
        error: "Failed to cancel join request",
        details: error.message,
      });
    }
  }

  async viewRequest(req, res) {
    const { userId, companyId } = req.params;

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
        return res.status(404).send({ error: "Join request not found" });
      }

      res.status(200).send({ joinRequest });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch join request",
        details: error.message,
      });
    }
  }
}

module.exports = new PendingController();
