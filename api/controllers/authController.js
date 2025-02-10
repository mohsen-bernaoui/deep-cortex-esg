const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { generateTokens } = require("../utils/generateTokens");

const register = async (req, res) => {
  try {
    const {
      password,
      email,
      firstName,
      lastName,
      dateofbirth,
      gender,
      phone,
      address,
    } = req.body;

    if (
      !password ||
      !email ||
      !firstName ||
      !lastName ||
      !dateofbirth ||
      !gender ||
      !phone ||
      !address
    ) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields." });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      password: hashedPassword,
      email,
      firstName,
      lastName,
      dateofbirth,
      gender,
      phone,
      address,
    });
    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    if (user.active === false) {
      return res
        .status(403)
        .json({ message: "Your account is inactive. Please contact support." });
    }
    const { token, refreshToken } = generateTokens(user._id, user.active);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
    });
    res.json(token);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const refreshToken = (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ error: "No refresh token" });

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid refresh token" });
    const tokens = generateTokens(decoded.userId, true);
    res.json(tokens);
  });
};

module.exports = { register, login, refreshToken };
