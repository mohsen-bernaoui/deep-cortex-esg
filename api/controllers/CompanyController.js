const Company = require("../models/Company");
const User = require("../models/User");
const mongoose = require("mongoose");
const { generate_Tokens_Logging } = require("../utils/generateTokens");

const CreateCompany = async (req, res) => {
  const { ownerId } = req.body;

  const user = await User.findById(ownerId);
  if (!user) {
    return res.status(404).send({ error: "User not found" });
  }

  const {
    organizationName,
    organizationDescription,
    country,
    phoneNumber,
    address,
    websiteURL,
    dateOfFoundation,
    founderName,
    organizationType,
    sectorOfActivity,
  } = req.body;

  if (
    !organizationName ||
    !organizationDescription ||
    !country ||
    !phoneNumber ||
    !address ||
    !websiteURL ||
    !dateOfFoundation ||
    !founderName ||
    !organizationType ||
    !sectorOfActivity
  ) {
    return res.status(400).send({ error: "All fields are required" });
  }

  try {
    const companyExists = await Company.findOne({ organizationName });
    if (companyExists) {
      return res
        .status(400)
        .send({ error: "Company with this name already exists" });
    }

    const company = new Company({
      ...req.body,
      owner: [user._id],
    });

    await company.save();
    user.role = "owner";
    user.isAffiliated = true;
    user.company = company._id;
    user.ownedCompanies.push(company._id);
    await user.save();
    const { accessToken, refreshToken } = generate_Tokens_Logging(
      user._id,
      user.active,
      user.role,
      user.isAffiliated,
      user.company
    );
    res.status(201).send(accessToken);
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to create company", details: error.message });
  }
};
const UpdateCompany = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ error: "Invalid company ID" });
  }

  try {
    const company = await Company.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!company) {
      return res.status(404).send({ error: "Company not found" });
    }

    // Check if the user is authorized to update the company (assuming role of owner is required)
    const userId = req.user._id; // Assuming the user's ID is attached to the request object (from middleware)
    if (!company.owner.includes(userId)) {
      return res
        .status(403)
        .send({ error: "You are not authorized to update this company" });
    }

    res.status(200).send(company);
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to update company", details: error.message });
  }
};
const DeleteCompany = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ error: "Invalid company ID" });
  }

  try {
    const company = await Company.findByIdAndDelete(id);
    if (!company) {
      return res.status(404).send({ error: "Company not found" });
    }

    // Check if the user is authorized to delete the company
    const userId = req.user._id; // Assuming user ID from middleware
    if (!company.owner.includes(userId)) {
      return res
        .status(403)
        .send({ error: "You are not authorized to delete this company" });
    }

    res.send({ message: "Company deleted successfully", company });
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to delete company", details: error.message });
  }
};
const GetCompany = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ error: "Invalid company ID" });
  }

  try {
    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).send({ error: "Company not found" });
    }
    res.send(company);
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to fetch company", details: error.message });
  }
};
const GetAllCompanies = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  try {
    const companies = await Company.find({})
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const totalCompanies = await Company.countDocuments();
    res.send({
      companies,
      totalCompanies,
      page,
      totalPages: Math.ceil(totalCompanies / limit),
    });
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to fetch companies", details: error.message });
  }
};
const AcceptEmployee = async (req, res) => {
  const { ownerId, userId, companyId } = req.body;

  try {
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).send({ error: "Company not found" });
    }

    if (!company.owner.includes(ownerId)) {
      return res
        .status(403)
        .send({ error: "Only company owners can accept employees" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send({ error: "User not found" });
    }

    if (company.employees.includes(userId)) {
      return res
        .status(400)
        .send({ error: "User is already an employee of this company" });
    }

    company.employees.push(userId);
    company.UserJoinRequests.pull(userId);
    await company.save();
    user.isAffiliated = true;
    user.company = companyId;
    user.role = "employee";
    await user.save();

    res.status(200).send({ message: "User successfully added as employee" });
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to accept employee", details: error.message });
  }
};
const RejectEmployee = async (req, res) => {
  const { ownerId, userId, companyId } = req.body;

  try {
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).send({ error: "Company not found" });
    }

    if (!company.owner.includes(ownerId)) {
      return res
        .status(403)
        .send({ error: "Only company owners can accept employees" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send({ error: "User not found" });
    }

    if (company.employees.includes(userId)) {
      return res
        .status(400)
        .send({ error: "User is already an employee of this company" });
    }

    company.employees.pull(userId);
    await company.save();

    await user.save();

    res
      .status(200)
      .send({ message: "User successfully added as employee", user, company });
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to accept employee", details: error.message });
  }
};
const RequestToJoinCompany = async (req, res) => {
  const { companyId, userId } = req.body;

  if (
    !mongoose.isValidObjectId(companyId) ||
    !mongoose.isValidObjectId(userId)
  ) {
    return res.status(400).send({ error: "Invalid company or user ID" });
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

    if (company.employees.includes(userId)) {
      return res
        .status(400)
        .send({ error: "User is already an employee of this company" });
    }

    if (company.UserJoinRequests.includes(userId)) {
      return res
        .status(400)
        .send({ error: "User has already requested to join this company" });
    }

    company.UserJoinRequests.push(userId);
    await company.save();

    res.status(200).send({
      message: "User has successfully requested to join the company",
      company,
    });
  } catch (error) {
    res.status(500).send({
      error: "Failed to process the join request",
      details: error.message,
    });
  }
};
const getUsersInCompany = async (req, res) => {
  try {
    const companyId = req.params.companyId;
    if (!mongoose.isValidObjectId(companyId)) {
      return res.status(400).send({ error: "Invalid company ID" });
    }
    const company = await Company.findById(companyId)
      .populate("employees")
      .populate("UserJoinRequests");
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    const users = [...company.employees, ...company.UserJoinRequests];
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};
const KickEmployee = async (req, res) => {
  const { ownerId, userId, companyId } = req.body;
  if (!mongoose.isValidObjectId(companyId)) {
    return res.status(400).send({ error: "Invalid company ID" });
  }
  if (!mongoose.isValidObjectId(userId)) {
    return res.status(400).send({ error: "Invalid user ID" });
  }
  if (!mongoose.isValidObjectId(ownerId)) {
    return res.status(400).send({ error: "Invalid owner ID" });
  }
  try {
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).send({ error: "Company not found" });
    }

    if (!company.employees.includes(userId)) {
      return res
        .status(400)
        .send({ error: "User is not an employee of this company" });
    }

    if (company.owner.toString() !== ownerId) {
      return res
        .status(403)
        .send({ error: "Only the owner can kick an employee" });
    }

    company.employees.pull(userId);
    await company.save();
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send({ error: "User not found" });
    }
    user.isAffiliated = false;
    user.company = null;
    user.role = "pending";
    await user.save();
    res.status(200).send({ message: "User successfully kicked" });
  } catch (error) {
    res
      .status(500)
      .send({ error: "Failed to kick employee", details: error.message });
  }
};

module.exports = {
  CreateCompany,
  UpdateCompany,
  DeleteCompany,
  GetCompany,
  GetAllCompanies,
  AcceptEmployee,
  RejectEmployee,
  RequestToJoinCompany,
  getUsersInCompany,
  KickEmployee,
};
