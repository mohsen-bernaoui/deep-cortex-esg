const bcrypt = require("bcrypt");
const User = require("../models/User/User");

const validateRequiredFields = (fields) => {
  for (const key in fields) {
    if (!fields[key]) {
      return `${key} is required`;
    }
  }
  return null;
};

const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

const checkUserCredentials = async (email, password) => {
  const user = await User.findOne({ Email: email }).select("+Password");
  if (!user) {
    return { error: "Invalid credentials" };
  }
  const isPasswordValid = await bcrypt.compare(password, user.Password);
  if (!isPasswordValid) {
    return { error: "Invalid credentials" };
  }
  return { user };
};

module.exports = {
  validateRequiredFields,
  hashPassword,
  checkUserCredentials,
};
