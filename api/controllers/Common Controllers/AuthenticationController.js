const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {
  GenerateRegisterTokens,
  GenerateLoginTokens,
} = require("../../utils/generateTokens");
const {
  validateRequiredFields,
  hashPassword,
  checkUserCredentials,
} = require("../../middlewares/Helper Functions");

class AuthenticationController {
  // User registration
  async register(req, res) {
    try {
      const {
        Email,
        Password,
        Firstname,
        Lastname,
        Dateofbirth,
        Gender,
        PhoneNumber,
        Address,
      } = req.body;
      const missingFieldError = validateRequiredFields({
        Email,
        Password,
        Firstname,
        Lastname,
        Dateofbirth,
        Gender,
        PhoneNumber,
        Address,
      });

      if (missingFieldError) {
        return res.status(400).json({ message: missingFieldError });
      }

      const existingUser = await User.findOne({ Email, Active: true });
      if (existingUser) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const hashedPassword = await hashPassword(Password);

      const user = new User({
        Email,
        Password: hashedPassword,
        Role: "pending",
      });

      await user.save();

      const userInformation = new UserInformation({
        UserId: user._id,
        Firstname,
        Lastname,
        Dateofbirth,
        Gender,
        PhoneNumber,
        Address,
      });

      await userInformation.save();

      user.UserInformation = userInformation._id;
      await user.save();

      const { AccessToken, RefreshToken } = GenerateRegisterTokens(
        user._id,
        user.Active,
        user.Role,
        userInformation.IsAffiliated
      );

      res.cookie("RefreshToken", RefreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
      });

      const userResponse = user.toObject();
      delete userResponse.Password;

      return res.status(200).json({
        AccessToken,
        User: userResponse,
        UserInformation: userInformation,
      });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  // User login
  async login(req, res) {
    try {
      const { Email, Password } = req.body;

      const missingFieldError = validateRequiredFields({
        Email,
        Password,
      });
      if (missingFieldError) {
        return res.status(400).json({ error: missingFieldError });
      }

      const { user, error } = await checkUserCredentials(Email, Password);
      if (error) {
        return res.status(401).json({ error });
      }

      if (!user.Active) {
        return res.status(403).json({
          message: "Your account is inactive. Please contact support.",
        });
      }

      const { accessToken, refreshToken } = GenerateLoginTokens(
        user._id,
        user.Active,
        user.Role,
        user.Company
      );

      if (!accessToken || !refreshToken) {
        return res.status(403).json({ message: "Unable to generate tokens." });
      }

      user.LastLogin = new Date();
      await user.save();

      res.cookie("RefreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
      });

      const userResponse = user.toObject();
      delete userResponse.Password;
      const userInformation = await UserInformation.findOne({
        UserId: user._id,
        Active: true,
      });

      return res.status(200).json({
        AccessToken: accessToken,
        User: userResponse,
        UserInformation: userInformation,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async logout(req, res) {
    res.cookie("RefreshToken", "", { maxAge: 0 });
    res.status(200).json({ message: "User logged out" });
  }

  async refreshToken(req, res) {
    const { accessToken } = req.body;
    if (!accessToken) return res.status(401).json({ error: "No access token" });

    jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ error: "Invalid access token" });
      const tokens = GenerateRegisterTokens(decoded.userId, true);
      return res.json(tokens);
    });
  }

  verifyEmail(req, res) {
    return res.status(501).json({ message: "Email verification not yet implemented." });
  }

  resetPassword(req, res) {
    return res.status(501).json({ message: "Password reset not yet implemented." });
  }

  // Change user password (not yet implemented)
  async changePassword(req, res) {
    try {
      const { id, newPassword, oldPassword } = req.body;

      const existingUser = await User.findOne({ _id: id });
      if (!existingUser) {
        return res.status(400).json({ message: "User does not exist" });
      }

      const isOldPasswordCorrect = await bcrypt.compare(
        oldPassword,
        existingUser.Password
      );
      if (!isOldPasswordCorrect) {
        return res.status(400).json({ message: "Old password is incorrect" });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      existingUser.Password = hashedPassword;
      await existingUser.save();

      res.status(200).json({ message: "Password updated successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new AuthenticationController();
