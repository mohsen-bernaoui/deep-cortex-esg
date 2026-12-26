const Owner = require("../../models/Company/Roles/Owner");
const UserInformation = require("../../models/User/User Information");
const mongoose = require("mongoose");

class OwnerSettingsController {
  // GET /owner/owner-settings/:userId?companyId=...
  async getOwnerSettings(req, res) {
    try {
      const { userId } = req.params;
      const { companyId } = req.query;

      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "Invalid user ID" });
      }

      const query = { UserId: userId, Active: true };
      if (companyId && mongoose.isValidObjectId(companyId)) {
        query.CompanyId = companyId;
      }

      const owner = await Owner.findOne(query).lean();
      if (!owner) {
        return res.status(404).json({ error: "Owner not found" });
      }

      const userInfo = await UserInformation.findOne({ UserId: userId }).lean();

      res.status(200).json({ owner, userInfo: userInfo || null });
    } catch (error) {
      res.status(500).json({
        error: "Failed to fetch owner settings",
        details: error.message,
      });
    }
  }

  // PUT /owner/owner-settings/:userId?companyId=...
  async updateOwnerSettings(req, res) {
    try {
      const { userId } = req.params;
      const { companyId } = req.query;
      const { owner: ownerData, userInfo: userInfoData } = req.body;

      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ error: "Invalid user ID" });
      }

      const query = { UserId: userId, Active: true };
      if (companyId && mongoose.isValidObjectId(companyId)) {
        query.CompanyId = companyId;
      }

      const [owner, userInfo] = await Promise.all([
        ownerData
          ? Owner.findOneAndUpdate(query, { $set: ownerData }, { new: true })
          : Owner.findOne(query).lean(),
        userInfoData
          ? UserInformation.findOneAndUpdate(
              { UserId: userId },
              { $set: userInfoData },
              { new: true }
            )
          : UserInformation.findOne({ UserId: userId }).lean(),
      ]);

      res.status(200).json({ owner, userInfo });
    } catch (error) {
      res.status(500).json({
        error: "Failed to update owner settings",
        details: error.message,
      });
    }
  }
}

module.exports = new OwnerSettingsController();
