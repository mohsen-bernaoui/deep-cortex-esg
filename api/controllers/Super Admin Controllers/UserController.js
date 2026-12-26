const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class UserController {
  // Archive a user (disable access, but keep user data)
  async archiveUser(req, res) {
    try {
      const { userId } = req.params;

      const user = await User.findByIdAndUpdate(
        userId,
        { Active: false },
        { new: true }
      ).select("-Password");

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: user._id,
      });

      res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation || null,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Restore an archived user
  async restoreUser(req, res) {
    try {
      const { userId } = req.params;

      const user = await User.findByIdAndUpdate(
        userId,
        { Active: true },
        { new: true }
      ).select("-Password");

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: user._id,
      });

      res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation || null,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Permanently delete a user (remove from the system)
  async deleteUser(req, res) {
    try {
      const { userId } = req.params;

      // First find the user to return in response before deletion
      const user = await User.findById(userId).select("-Password");
      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: user._id,
      });

      // Delete user information first if exists
      if (userInformation) {
        await UserInformation.findByIdAndDelete(userInformation._id);
      }

      // Then delete the user
      await User.findByIdAndDelete(userId);

      res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation || null,
        message: "User permanently deleted",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get details of a specific user
  async getUserDetails(req, res) {
    try {
      const { userId } = req.params;

      const user = await User.findById(userId)
        .select("-Password")
        .populate("UserInformation")
        .populate("Company");

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: user._id,
      });

      res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation || null,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // List all users (with filters if necessary)
  async listAllUsers(req, res) {
    try {
      const { role, active, page = 1, limit = 10 } = req.query;

      const query = {};
      if (role) query.Role = role;
      if (active !== undefined) query.Active = active === "true";

      const users = await User.find(query)
        .select("-Password")
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const count = await User.countDocuments(query);

      // Get user information for all users
      const userIds = users.map((user) => user._id);
      const userInformations = await UserInformation.find({
        UserId: { $in: userIds },
      });

      // Create a map for quick lookup
      const userInfoMap = {};
      userInformations.forEach((info) => {
        userInfoMap[info.UserId.toString()] = info;
      });

      // Attach user information to each user
      const usersWithInfo = users.map((user) => ({
        User: user,
        UserInformation: userInfoMap[user._id.toString()] || null,
      }));

      res.status(200).json({
        success: true,
        data: usersWithInfo,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update user role
  async updateUserRole(req, res) {
    try {
      const { userId } = req.params;
      const { role } = req.body;

      if (!["pending", "employee", "owner", "superadmin"].includes(role)) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid role" });
      }

      const user = await User.findByIdAndUpdate(
        userId,
        { Role: role },
        { new: true }
      ).select("-Password");

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: user._id,
      });

      res.status(200).json({
        success: true,
        User: user,
        UserInformation: userInformation || null,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new UserController();
