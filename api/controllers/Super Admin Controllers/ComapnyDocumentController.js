const VerificationDocuments = require("../../models/Company/Documents/Verification Documents");
const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class CompanyDocumentController {
  // Validate Company document
  async validateDocument(req, res) {
    try {
      const { documentId } = req.params;

      const document = await VerificationDocuments.findByIdAndUpdate(
        documentId,
        { Validated: true, ReviewDate: new Date() },
        { new: true }
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      // Get related company data
      const company = await Company.findById(document.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: document.CompanyId,
      });
      const uploadedBy = await Owner.findById(document.UploadedBy);
      const user = await User.findById(uploadedBy.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: uploadedBy.UserId,
      });

      res.status(200).json({
        success: true,
        Document: document,
        Company: company,
        CompanyInformation: companyInformation,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Approve Company document
  async approveDocument(req, res) {
    try {
      const { documentId } = req.params;
      const { comments } = req.body;

      const document = await VerificationDocuments.findByIdAndUpdate(
        documentId,
        {
          Validated: true,
          Status: "approved",
          ReviewDate: new Date(),
          Comments: comments || "",
        },
        { new: true }
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      res.status(200).json({
        success: true,
        Document: document,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Reject Company document
  async rejectDocument(req, res) {
    try {
      const { documentId } = req.params;
      const { comments } = req.body;

      const document = await VerificationDocuments.findByIdAndUpdate(
        documentId,
        {
          Validated: false,
          Status: "rejected",
          ReviewDate: new Date(),
          Comments: comments || "",
        },
        { new: true }
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      // Get uploader info if needed
      const uploadedBy = await Owner.findById(document.UploadedBy);
      const user = await User.findById(uploadedBy.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: uploadedBy.UserId,
      });

      res.status(200).json({
        success: true,
        Document: document,
        User: user,
        UserInformation: userInformation,
        message: "Document rejected",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Archive Company document
  async archiveDocument(req, res) {
    try {
      const { documentId } = req.params;

      const document = await VerificationDocuments.findByIdAndUpdate(
        documentId,
        { Active: false },
        { new: true }
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      res.status(200).json({
        success: true,
        Document: document,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Restore archived document
  async restoreDocument(req, res) {
    try {
      const { documentId } = req.params;

      const document = await VerificationDocuments.findByIdAndUpdate(
        documentId,
        { Active: true },
        { new: true }
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      res.status(200).json({
        success: true,
        Document: document,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Permanently delete Company document
  async deleteDocument(req, res) {
    try {
      const { documentId } = req.params;

      const document = await VerificationDocuments.findByIdAndDelete(
        documentId
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      res.status(200).json({
        success: true,
        Document: document,
        message: "Document permanently deleted",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get document details
  async getDocumentDetails(req, res) {
    try {
      const { documentId } = req.params;

      const document = await VerificationDocuments.findById(documentId);
      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      // Get related data
      const company = await Company.findById(document.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: document.CompanyId,
      });
      const uploadedBy = await Owner.findById(document.UploadedBy);
      const user = await User.findById(uploadedBy.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: uploadedBy.UserId,
      });

      res.status(200).json({
        success: true,
        Document: document,
        Company: company,
        CompanyInformation: companyInformation,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all Company documents (with filters)
  async getAllDocuments(req, res) {
    try {
      const {
        companyId,
        validated,
        active,
        category,
        page = 1,
        limit = 10,
      } = req.query;

      const query = {};
      if (companyId) query.CompanyId = companyId;
      if (validated !== undefined) query.Validated = validated === "true";
      if (active !== undefined) query.Active = active === "true";
      if (category) query.Category = category;

      const documents = await VerificationDocuments.find(query)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const count = await VerificationDocuments.countDocuments(query);

      res.status(200).json({
        success: true,
        data: documents,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update document details
  async updateDocumentDetails(req, res) {
    try {
      const { documentId } = req.params;
      const updateData = req.body;

      const document = await VerificationDocuments.findByIdAndUpdate(
        documentId,
        updateData,
        { new: true }
      );

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      res.status(200).json({
        success: true,
        Document: document,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new CompanyDocumentController();
