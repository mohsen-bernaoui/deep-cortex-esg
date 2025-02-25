const User = require("../models/User");
const bcrypt = require("bcrypt");
const { generate_Tokens_Logging } = require("../utils/generateTokens");

const UpdateUser = async (req, res) => {
  try {
    const { email, ...updatedFields } = req.body;

    // Check if the user exists
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }

    // Update the existing user
    const updatedUser = await User.findOneAndUpdate(
      { email }, // Find user by email
      { $set: updatedFields }, // Update only the provided fields
      { new: true, runValidators: true } // Return updated user and validate input
    );

    res.status(200).json({ message: "User updated successfully", updatedUser });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const UpdatePassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      password: hashedPassword,
    });
    await user.save();
    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const UpdateUserRole = async (req, res) => {
  try {
    const { email, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const user = new User({
      role,
    });
    await user.save();
    res.status(200).json({ message: "Role updated successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const DeleteUser = async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const user = new User({
      active: false,
    });
    await user.save();
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const GetUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await User.findById(id).lean(); // `lean()` returns a plain object instead of a Mongoose document
    if (!user) {
      return res.status(404).json({ message: "User does not exist" });
    }

    const {
      password,
      isVerifiedByCompany,
      lastLogin,
      active,
      company,
      createdAt,
      updatedAt,
      ...filteredUser
    } = user;

    return res.status(200).json(filteredUser);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
const GetAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    const data = users.map((user) => {
      const {
        password,
        isVerifiedByCompany,
        lastLogin,
        active,
        company,
        ...data
      } = user;
      return data;
    });
    res.status(200).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const CheckAffiliation = async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const affiliation = existingUser.isAffiliated;
    res.status(200).json({ affiliation });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const CheckRole = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const role = user.role;
    if (role !== "pending") {
      const { accessToken, refreshToken } = generate_Tokens_Logging(
        user._id,
        user.active,
        user.role,
        user.isAffiliated,
        user.company
      );
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
      });
      res.status(200).json({ role, accessToken });
    } else {
      res.status(200).json({ role });
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
module.exports = {
  UpdateUser,
  UpdatePassword,
  UpdateUserRole,
  DeleteUser,
  GetUser,
  GetAllUsers,
  CheckAffiliation,
  CheckRole,
};
