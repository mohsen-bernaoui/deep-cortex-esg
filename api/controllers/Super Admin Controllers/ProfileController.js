const Superadmin = require("../../models/User/Super Admin");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class ProfileController {
  async getMyProfile(req, res) {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({
          Success: false,
          message: "user not found",
        });
      }

      const userInfo = await UserInformation.findById(user.UserInformation);
      if (!userInfo) {
        return res.status(404).json({
          Success: false,
          message: "User information not found",
        });
      }

      const superadmin = await Superadmin.findOne({ UserId: user._id });
      if (!superadmin) {
        return res.status(404).json({
          Success: false,
          message: "Superadmin permissions not found",
        });
      }

      res.status(200).json({
        Success: true,
        User: user,
        UserInformation: userInfo,
        SuperAdmin: superadmin,
      });
    } catch (error) {
      res.status(500).json({
        Success: false,
        message: error.message,
      });
    }
  }

  async updateMyProfile(req, res) {
    try {
      const userInfo = req.body;
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({
          Success: false,
          message: "User not found",
        });
      }

      const updatedInfo = await UserInformation.findByIdAndUpdate(
        user.UserInformation,
        userInfo,
        { new: true, runValidators: true }
      );

      res.status(200).json({
        Success: true,
        User: user,
        UserInformation: updatedInfo,
        message: "Profile updated successfully",
      });
    } catch (error) {
      res.status(400).json({
        Success: false,
        message: error.message,
      });
    }
  }

  async deleteAdmin(req, res) {
    try {
      const { id } = req.params;
      const adminToDelete = await User.findById(id);

      if (!adminToDelete) {
        return res.status(404).json({
          Success: false,
          message: "Admin not found",
        });
      }

      // Check if the requesting user has permission to delete admins
      const requestingUser = await User.findById(req.user._id);
      const requestingSuperadmin = await Superadmin.findOne({
        UserId: requestingUser._id,
      });

      if (!requestingSuperadmin?.Superadmins?.delete) {
        return res.status(403).json({
          Success: false,
          message: "You don't have permission to delete admins",
        });
      }

      // Delete the superadmin permissions
      await Superadmin.findOneAndDelete({ UserId: adminToDelete._id });

      // Downgrade the user role to pending
      const updatedUser = await User.findByIdAndUpdate(
        id,
        { $unset: { Superadmin: "" }, Role: "pending" },
        { new: true }
      ).select("-Password");

      res.status(200).json({
        Success: true,
        message: "Admin deleted successfully",
        User: updatedUser,
      });
    } catch (error) {
      res.status(400).json({
        Success: false,
        message: error.message,
      });
    }
  }

  async archiveAdmin(req, res) {
    try {
      const { id } = req.params;
      const { archive } = req.body;

      if (typeof archive !== "boolean") {
        return res.status(400).json({
          Success: false,
          message: "Archive status must be a boolean",
        });
      }

      const adminToArchive = await User.findById(id);

      if (!adminToArchive) {
        return res.status(404).json({
          Success: false,
          message: "Admin not found",
        });
      }

      // Check if the requesting user has permission to archive admins
      const requestingUser = await User.findById(req.user._id);
      const requestingSuperadmin = await Superadmin.findOne({
        UserId: requestingUser._id,
      });

      if (!requestingSuperadmin?.Superadmins?.archive) {
        return res.status(403).json({
          Success: false,
          message: "You don't have permission to archive admins",
        });
      }

      // Update the user's active status
      const updatedUser = await User.findByIdAndUpdate(
        id,
        { Active: !archive },
        { new: true }
      ).select("-Password");

      res.status(200).json({
        Success: true,
        message: archive
          ? "Admin archived successfully"
          : "Admin unarchived successfully",
        User: updatedUser,
      });
    } catch (error) {
      res.status(400).json({
        Success: false,
        message: error.message,
      });
    }
  }

  async updateMyPermissions(req, res) {
    try {
      const { permissions } = req.body;
      if (!permissions) {
        return res.status(400).json({
          Success: false,
          message: "Permissions data is required",
        });
      }

      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          Success: false,
          message: "User not found",
        });
      }

      const superadmin = await Superadmin.findOne({ UserId: user._id });
      if (!superadmin) {
        return res.status(404).json({
          Success: false,
          message: "Superadmin permissions not found",
        });
      }

      const updatedSuperadmin = await Superadmin.findByIdAndUpdate(
        superadmin._id,
        { $set: permissions },
        { new: true, runValidators: true }
      );

      const userInfo = await UserInformation.findById(user.UserInformation);

      res.status(200).json({
        Success: true,
        User: {
          _id: user._id,
          Email: user.Email,
          Role: user.Role,
          LastLogin: user.LastLogin,
          Active: user.Active,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
        UserInformation: userInfo,
        SuperAdmin: updatedSuperadmin,
        message: "Permissions updated successfully",
      });
    } catch (error) {
      res.status(400).json({
        Success: false,
        message: error.message,
      });
    }
  }

  async getAllUsers(req, res) {
    try {
      const { page = 1, limit = 10, role, search } = req.query;
      const query = {};

      if (role) query.Role = role;
      if (search) {
        query.$or = [{ Email: { $regex: search, $options: "i" } }];
      }

      const users = await User.find(query)
        .select("-Password")
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 })
        .lean();

      const count = await User.countDocuments(query);

      // Get related data
      const userInfoIds = users.map((u) => u.UserInformation).filter(Boolean);
      const superadminUserIds = users
        .filter((u) => u.Superadmin)
        .map((u) => u._id);

      const [userInfos, superadmins] = await Promise.all([
        UserInformation.find({ _id: { $in: userInfoIds } }).lean(),
        Superadmin.find({ UserId: { $in: superadminUserIds } }).lean(),
      ]);

      // Create lookup maps
      const userInfoMap = userInfos.reduce((map, info) => {
        map[info._id] = info;
        return map;
      }, {});

      const superadminMap = superadmins.reduce((map, admin) => {
        map[admin.UserId] = admin;
        return map;
      }, {});

      const formattedUsers = users.map((user) => ({
        Success: true,
        User: {
          _id: user._id,
          Email: user.Email,
          Role: user.Role,
          LastLogin: user.LastLogin,
          Active: user.Active,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
        UserInformation: user.UserInformation
          ? userInfoMap[user.UserInformation]
          : null,
        SuperAdmin: user.Superadmin ? superadminMap[user._id] : null,
      }));

      res.status(200).json({
        Success: true,
        data: formattedUsers,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        totalUsers: count,
      });
    } catch (error) {
      res.status(500).json({
        Success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ProfileController();
