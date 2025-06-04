const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const VerificationDocuments = require("../../models/Company/Documents/Verification Documents");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class VerificationController {
  // Verify company and ESG documents
  async verifyCompanyAndDocuments(req, res) {
    try {
      const { companyId } = req.params;
      const { comments } = req.body;

      // Verify company
      const company = await Company.findByIdAndUpdate(
        companyId,
        { Verified: true },
        { new: true }
      );

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      // Verify all pending documents
      await VerificationDocuments.updateMany(
        { CompanyId: companyId, Status: "pending" },
        {
          Status: "approved",
          Validated: true,
          ReviewDate: new Date(),
          Comments: comments || "Approved during company verification",
        }
      );

      // Get updated documents
      const documents = await VerificationDocuments.find({
        CompanyId: companyId,
      });
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: companyId,
      });

      res.status(200).json({
        success: true,
        Company: company,
        CompanyInformation: companyInformation,
        Documents: documents,
        message: "Company and documents verified successfully",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Reject verification request
  async rejectVerification(req, res) {
    try {
      const { companyId } = req.params;
      const { reason } = req.body;

      // Reject company verification
      const company = await Company.findByIdAndUpdate(
        companyId,
        { Verified: false },
        { new: true }
      );

      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      // Get company owners for notification
      const owners = await Owner.find({ CompanyId: companyId, Active: true });
      const usersWithInfo = await Promise.all(
        owners.map(async (owner) => {
          const user = await User.findById(owner.UserId).select("-Password");
          const userInformation = await UserInformation.findOne({
            UserId: owner.UserId,
          });
          return {
            Owner: owner,
            User: user,
            UserInformation: userInformation,
          };
        })
      );

      res.status(200).json({
        success: true,
        Company: company,
        Owners: usersWithInfo,
        message: `Verification rejected: ${reason}`,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get verification status
  async getVerificationStatus(req, res) {
    try {
      const { companyId } = req.params;

      const company = await Company.findById(companyId);
      if (!company) {
        return res
          .status(404)
          .json({ success: false, message: "Company not found" });
      }

      // Get document validation stats
      const totalDocuments = await VerificationDocuments.countDocuments({
        CompanyId: companyId,
      });
      const validatedDocuments = await VerificationDocuments.countDocuments({
        CompanyId: companyId,
        Validated: true,
      });

      res.status(200).json({
        success: true,
        Company: company,
        VerificationStatus: {
          isVerified: company.Verified,
          documentsTotal: totalDocuments,
          documentsValidated: validatedDocuments,
          validationPercentage:
            totalDocuments > 0
              ? Math.round((validatedDocuments / totalDocuments) * 100)
              : 0,
        },
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new VerificationController();
