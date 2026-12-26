const User = require("../../models/User/User");
const Superadmin = require("../../models/User/Super Admin");
const UserInformation = require("../../models/User/User Information");
const bcrypt = require("bcrypt");

class SuperAdminController {
  // @desc    Get all superadmins
  // @route   GET /api/superadmin
  // @access  Private (Superadmin)
  async getAllSuperadmins(req, res) {
    try {
      const requester = await Superadmin.findOne({ UserId: req.user.id });
      if (!requester) {
        return res
          .status(403)
          .json({ success: false, error: "Unauthorized access" });
      }

      const superadmins = await Superadmin.find().populate({
        path: "UserId",
        select: "Email Active Role LastLogin",
        populate: {
          path: "UserInformation",
          select: "Firstname Lastname PhoneNumber",
        },
      });

      res.status(200).json({ success: true, data: superadmins });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  // @desc    Create a new superadmin
  // @route   POST /api/superadmin
  // @access  Private (Superadmin with Superadmins.create permission)
  async createSuperadmin(req, res) {
    try {
      const requester = await Superadmin.findOne({ UserId: req.user.id });
      if (!requester?.Superadmins?.archive) {
        return res
          .status(403)
          .json({ success: false, error: "Unauthorized access" });
      }

      const count = await Superadmin.countDocuments();
      if (count >= 5) {
        return res.status(400).json({
          success: false,
          error: "Maximum limit of 5 Super Admins reached",
        });
      }

      const {
        email,
        password,
        firstname,
        lastname,
        phoneNumber,
        dateOfBirth,
        gender,
        address,
      } = req.body;

      const existingUser = await User.findOne({ Email: email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: "User with this email already exists",
        });
      }

      const userInfo = new UserInformation({
        Firstname: firstname,
        Lastname: lastname,
        Dateofbirth: dateOfBirth,
        PhoneNumber: phoneNumber,
        Address: {
          Country: address.country,
          State: address.state,
          City: address.city,
          ZipCode: address.zipCode,
          Street: address.street,
        },
        Gender: gender,
      });
      await userInfo.save();

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = new User({
        Email: email,
        Password: hashedPassword,
        UserInformation: userInfo._id,
        Role: "superadmin",
        Active: true,
      });
      await user.save();

      const superadmin = new Superadmin({
        UserId: user._id,
        Users: {},
        Companies: {},
        Documents: {},
        Employees: {},
        Owners: {},
        Superadmins: { delete: false, archive: false },
      });
      await superadmin.save();

      res.status(201).json({ success: true, data: superadmin });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  // @desc    Update superadmin permissions
  // @route   PUT /api/superadmin/:id/permissions
  // @access  Private (Superadmin with Superadmins.archive permission)
  async updateSuperadminPermissions(req, res) {
    try {
      const requester = await Superadmin.findOne({ UserId: req.user.id });
      if (!requester?.Superadmins?.archive) {
        return res
          .status(403)
          .json({ success: false, error: "Unauthorized access" });
      }

      const { id } = req.params;
      const { permissions } = req.body;

      if (id === req.user.id) {
        return res.status(400).json({
          success: false,
          error: "Cannot modify your own permissions",
        });
      }

      const superadmin = await Superadmin.findByIdAndUpdate(
        id,
        { $set: permissions },
        { new: true, runValidators: true }
      );

      if (!superadmin) {
        return res
          .status(404)
          .json({ success: false, error: "Superadmin not found" });
      }

      res.status(200).json({ success: true, data: superadmin });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  // @desc    Delete a superadmin
  // @route   DELETE /api/superadmin/:id
  // @access  Private (Superadmin with Superadmins.delete permission)
  async deleteSuperadmin(req, res) {
    try {
      const requester = await Superadmin.findOne({ UserId: req.user.id });
      if (!requester?.Superadmins?.delete) {
        return res
          .status(403)
          .json({ success: false, error: "Unauthorized access" });
      }

      const { id } = req.params;

      if (id === req.user.id) {
        return res
          .status(400)
          .json({ success: false, error: "Cannot delete yourself" });
      }

      const superadmin = await Superadmin.findById(id);
      if (!superadmin) {
        return res
          .status(404)
          .json({ success: false, error: "Superadmin not found" });
      }

      await User.findByIdAndDelete(superadmin.UserId);
      await UserInformation.findOneAndDelete({ UserId: superadmin.UserId });
      await Superadmin.findByIdAndDelete(id);

      res.status(200).json({ success: true, data: {} });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  // @desc    Get a specific superadmin's permissions
  // @route   GET /api/superadmin/permissions
  // @access  Private (Superadmin)
  async getMyPermissions(req, res) {
    try {
      const superadmin = await Superadmin.findOne({ UserId: req.user.id });
      if (!superadmin) {
        return res
          .status(403)
          .json({ success: false, error: "Unauthorized access" });
      }

      res.status(200).json({ success: true, data: superadmin });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
}

module.exports = new SuperAdminController();
