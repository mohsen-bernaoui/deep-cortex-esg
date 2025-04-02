const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class UserController {
  async getProfile(req, res) {
    try {
      const userId = req.params.id;

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }
      const userInformation = await UserInformation.findById(
        user.UserInformation
      );
      if (!userInformation) {
        return res.status(404).send({ error: "User information not found" });
      }

      res.status(200).send({ User: user, UserInformation: userInformation });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch user profile",
        details: error.message,
      });
    }
  }

  async updateProfile(req, res) {
    try {
      const userId = req.params.id;
      let { Active, ...userInfoUpdates } = req.body;

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }

      if (!user.UserInformation) {
        return res
          .status(400)
          .send({ error: "User information does not exist" });
      }

      const updatedUserInfo = await UserInformation.findOneAndUpdate(
        { UserId: userId },
        userInfoUpdates,
        { new: true, runValidators: true }
      );

      if (!updatedUserInfo) {
        return res.status(404).send({ error: "User information not found" });
      }

      res.status(200).send({
        userInformation: updatedUserInfo,
      });
    } catch (error) {
      res.status(500).send({
        error: "Failed to update user information",
        details: error.message,
      });
    }
  }

  async deleteProfile(req, res) {
    try {
      const userId = req.user._id;

      const user = await User.findByIdAndUpdate(
        userId,
        { Active: false },
        { new: true }
      );
      if (!user) {
        return res.status(404).send({ error: "User not found" });
      }
      const userInformation = await UserInformation.findByIdAndUpdate(
        user.UserInformation,
        { Active: false },
        { new: true }
      );
      await userInformation.save();
      await user.save();
      res.status(200).send({ message: "User profile deactivated" });
    } catch (error) {
      res
        .status(500)
        .send({ error: "Failed to delete profile", details: error.message });
    }
  }
}

module.exports = new UserController();
