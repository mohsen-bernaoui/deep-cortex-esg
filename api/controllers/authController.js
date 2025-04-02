const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const {
  generateTokens,
  GenerateLoginTokens,
} = require("../utils/generateTokens");
const User = require("../models/User/User");

const register = async (req, res) => {
  try {
    const {
      password,
      email,
      firstname,
      lastname,
      dateofbirth,
      gender,
      phoneNumber,
      address,
    } = req.body;
    if (
      !password ||
      !email ||
      !firstname ||
      !lastname ||
      !dateofbirth ||
      !gender ||
      !phoneNumber ||
      !address
    ) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields." });
    }

    const existingUser = await User.findOne({ email, active: true });
    if (existingUser) {
      return res.status(400).json({ message: "email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      password: hashedPassword,
      email,
      firstname,
      lastname,
      dateofbirth,
      gender,
      phoneNumber,
      address,
    });
    await user.save();
    const { accessToken, refreshToken } = generateTokens(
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
    const userResponse = user.toObject();
    delete userResponse.password;
    res.status(200).json({
      accessToken,
      user: userResponse,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required." });
    }
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    if (user.active === false) {
      return res
        .status(403)
        .json({ message: "Your account is inactive. Please contact support." });
    }
    const { accessToken, refreshToken } = GenerateLoginTokens(
      user._id,
      user.active,
      user.role,
      user.isAffiliated,
      user.company
    );

    if (!accessToken || !refreshToken) {
      return res
        .status(403)
        .json({ message: "Unable to generate tokens, account inactive." });
    }
    user.lastLogin = new Date();
    await user.save();
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
    });
    const userResponse = user.toObject();
    delete userResponse.password;
    res.status(200).json({
      accessToken,
      user: userResponse,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const refreshToken = (req, res) => {
  const { accessToken } = req.body;
  if (!accessToken) return res.status(401).json({ error: "No access token" });

  jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid access token" });
    const tokens = generateTokens(decoded.userId, true);
    res.json(tokens);
  });
};
const logout = async (req, res) => {
  res.cookie("refreshToken", "", { maxAge: 0 });
  res.status(200).json({ message: "User logged out" });
};
module.exports = { register, login, refreshToken, logout };
