const User = require("../../models/User/User");
const GenerateGetRoleToken = require("../../utils/generateTokens");
const UserInformation = require("../../models/User/User Information");

class ValidationController {
  // Verify a company or ESG document
  verify(req, res) {
    /* implementation */
  }

  // Get validation status
  getValidationStatus(req, res) {
    /* implementation */
  }
  //Get Role
  async getRole(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);
      if (!user) {
        return res.status(400).json({ message: "User does not exist" });
      }
      const role = user.Role;
      const accessToken = GenerateGetRoleToken(
        user._id,
        user.Active,
        user.Role,
        user.Company
      );
      res.status(200).json({ role, accessToken });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  // Check affiliation
  async checkAffiliation(req, res) {
    try {
      const { email } = req.body;
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        return res.status(400).json({ message: "User does not exist" });
      }
      const userInformation = await UserInformation.findOne({
        UserId: existingUser._id,
      });
      const affiliation = userInformation.IsAffiliated;
      res.status(200).json({ affiliation });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new ValidationController();
