const JoinRequest = require("../../models/Company/Company Requests/Join Request");

class PromotionController {
  async viewPromotionStatus(req, res) {
    const { userId, companyId } = req.params;

    if (
      !mongoose.isValidObjectId(userId) ||
      !mongoose.isValidObjectId(companyId)
    ) {
      return res.status(400).send({ error: "Invalid company or user ID" });
    }

    try {
      const joinRequest = await JoinRequest.findOne({
        UserId: userId,
        CompanyId: companyId,
      });

      if (!joinRequest) {
        return res.status(404).send({ error: "Join request not found" });
      }

      res.status(200).send({ joinRequest });
    } catch (error) {
      res.status(500).send({
        error: "Failed to fetch join request",
        details: error.message,
      });
    }
  }
}

module.exports = new PromotionController();
