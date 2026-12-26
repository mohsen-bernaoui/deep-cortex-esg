const mongoose = require("mongoose");
const UserInformation = require("../../models/User/User Information");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");

class UserController {
  // View personal information of the Owner model
  async viewPersonalInfo(req, res) {
    try {
      // Get the Owner's ID from the logged-in user (assumed to be available via req.user)
      const ownerId = req.params.id;
      const user = await User.findById(ownerId);

      // Find the owner by their UserId
      const owner = await Owner.findOne({ UserId: ownerId });

      // Fetch the personal information of the owner
      const userInfo = await UserInformation.findOne({ UserId: owner.UserId });
      if (!userInfo) {
        return res.status(404).send({ error: "User information not found" });
      }

      return res
        .status(200)
        .send({ User: user, Owner: owner, UserInformation: userInfo });
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching personal info",
        details: error.message,
      });
    }
  }

  // View user details (could be Owner or Employee)
  async getUserDetails(req, res) {
    try {
      const { userId } = req.params;

      // Fetch the personal information of the user
      const userInfo = await UserInformation.findOne({ UserId: userId });
      if (!userInfo) {
        return res.status(404).send({ error: "User information not found" });
      }

      return res.status(200).send({ userInfo });
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while fetching user details",
        details: error.message,
      });
    }
  }

  // Update own user details (Owner updates their personal information)
  async updateProfile(req, res) {
    try {
      const ownerId = req.user._id; // Assuming the owner is logged in

      // Fetch the Owner's user information
      const userInfo = await UserInformation.findOne({ UserId: ownerId });
      if (!userInfo) {
        return res.status(404).send({ error: "User information not found" });
      }

      // Update the user information with the new data from the request body
      const updatedInfo = await UserInformation.findByIdAndUpdate(
        userInfo._id,
        req.body,
        { new: true }
      );
      return res.status(200).send(updatedInfo);
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while updating the profile",
        details: error.message,
      });
    }
  }

  // Update user details from the Owner model (i.e., update Owner-related fields like occupation, LinkedIn profile)
  async updateUserDetails(req, res) {
    try {
      const { ownerId } = req.params; // The owner whose details need to be updated
      const { Occupation, LinkedInProfile, UserDescription, CompanyEmail } =
        req.body;

      // Find the owner
      const owner = await Owner.findById(ownerId);
      if (!owner) {
        return res.status(404).send({ error: "Owner not found" });
      }

      // Update the Owner model with the new data
      owner.Occupation = Occupation || owner.Occupation;
      owner.LinkedInProfile = LinkedInProfile || owner.LinkedInProfile;
      owner.UserDescription = UserDescription || owner.UserDescription;
      owner.CompanyEmail = CompanyEmail || owner.CompanyEmail;

      const updatedOwner = await owner.save();
      return res.status(200).send(updatedOwner);
    } catch (error) {
      return res.status(500).send({
        error: "An error occurred while updating the user details",
        details: error.message,
      });
    }
  }
}

module.exports = new UserController();
