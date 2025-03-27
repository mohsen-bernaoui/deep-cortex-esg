const User = require("../models/User");
const Company = require("../models/Company");
const bcrypt = require("bcrypt");
const { GenerateLoginTokens } = require("../utils/generateTokens");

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
    const {
      password,
      isVerifiedByCompany,
      lastLogin,
      active,
      company,
      createdAt,
      updatedAt,
      ...filteredUser
    } = updatedUser;
    res.status(200).json(filteredUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const UpdatePassword = async (req, res) => {
  try {
    const { id, newPassword, oldPassword } = req.body;
    const existingUser = await User.findOne({ _id: id });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    if (!bcrypt.compare(oldPassword, existingUser.password)) {
      return res.status(400).json({ message: "Old password is incorrect " });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    existingUser.password = hashedPassword;
    await existingUser.save();
    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const UpdateOwnerRole = async (req, res) => {
  try {
    const { id, Email } = req.body;
    const existingUser = await User.findOne({ _id: id, email: Email });
    if (!existingUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    if (existingUser.role === "superadmin") {
      return res
        .status(400)
        .json({ message: "Superadmin role cannot be changed" });
    }
    if (existingUser.role === "employee") {
      return res
        .status(400)
        .json({ message: "Employee role cannot be changed" });
    }
    const company = await Company.findOne({ owner: existingUser._id });
    if (!company) {
      return res.status(400).json({ message: "User does not own a company" });
    }
    if (company.owner.length == 1) {
      return res
        .status(400)
        .json({ message: "Company must have at least one owner" });
    }
    if (existingUser.role === "owner") {
      existingUser.role = "employee";
      existingUser.ownedCompanies = [];
      company.owner.remove(existingUser._id);
      company.employees.push(existingUser._id);
      await company.save();
    }
    await existingUser.save();
    const { accessToken, refreshToken } = GenerateLoginTokens(
      existingUser._id,
      existingUser.active,
      existingUser.role,
      existingUser.isAffiliated,
      existingUser.company
    );
    res.status(200).json(accessToken);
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

    const user = await User.findById(id).lean();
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
    const { accessToken, refreshToken } = GenerateLoginTokens(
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
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = {
  UpdateUser,
  UpdatePassword,
  UpdateOwnerRole,
  DeleteUser,
  GetUser,
  GetAllUsers,
  CheckAffiliation,
  CheckRole,
};
