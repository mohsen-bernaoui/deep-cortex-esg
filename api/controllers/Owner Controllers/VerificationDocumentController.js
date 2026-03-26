const Company = require("../../models/Company/Company");
const VerificationDocuments = require("../../models/Company/Documents/Verification Documents");
const Owner = require("../../models/Company/Roles/Owner");
const { uploadFiles } = require("../../utils/Upload Document");

class VerificationDocumentsController {
  //upload company document
  async uploadCompanyDocument(req, res) {
    try {
      const companyId = req.params.companyId || req.body.companyId;
      const uploadedBy = req.params.uploadedBy || req.body.uploadedBy;

      if (!req.file && !req.files) {
        return res.status(400).json({ error: "No files uploaded." });
      }

      const file = req.file || req.files[0];

      // Upload file using the helper function
      const uploadedFile = await uploadFiles(file, companyId, uploadedBy);

      const owner = await Owner.findOne({ UserId: uploadedBy });

      const verificationDocument = new VerificationDocuments({
        UploadedBy: owner._id,
        CompanyId: companyId,
        ResourceUrl: uploadedFile.url,
        Title: req.body.title,
        Category: req.body.category,
        DocumentDescription: req.body.description,
        Type: uploadedFile.type,
        Size: uploadedFile.size,
        AccessControl: owner._id,
      });

      await verificationDocument.save();
      const company = await Company.findById(companyId);
      company.OrganizationDocument.push({
        CompanyVerifications: verificationDocument._id,
      });
      await company.save();

      res.status(200).json({
        message: "File uploaded successfully",
        VerificationDocuments: verificationDocument,
        Company: company,
      });
    } catch (error) {
      console.error("Error in uploadCompanyDocument:", error);
      res.status(500).json({
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }

  //get company document status
  async getCompanyDocumentStatus(req, res) {
    try {
      const companyId = req.params.companyId;
      const documentId = req.params.documentId;

      // Find the latest verification document for the company
      const latestDocument = await VerificationDocuments.findOne({
        CompanyId: companyId,
        _id: documentId,
      })
        .sort({ createdAt: -1 })
        .select("Validated");

      if (!latestDocument) {
        return res
          .status(404)
          .json({ message: "No documents found for this company." });
      }

      res.status(200).json({ validated: latestDocument.Validated });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  //get company document details
  async viewCompanyDocumentDetail(req, res) {
    try {
      const companyId = req.params.companyId;
      const documentId = req.params.documentId;

      const query = companyId
        ? { CompanyId: companyId, _id: documentId, Active: true }
        : { _id: documentId, Active: true };

      const document = await VerificationDocuments.findOne(query)

        .populate("UploadedBy")
        .populate("CompanyId")
        .populate("AccessControl");

      if (!document) {
        return res.status(404).json({ message: "Document not found." });
      }

      res.status(200).json({ VerificationDocuments: document });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  //get all company documents
  async listCompanyDocuments(req, res) {
    try {
      const companyId = req.params.companyId; // Extract companyId from URL params

      const documents = await VerificationDocuments.find({
        CompanyId: companyId,
        Active: true,
      });

      if (!documents || documents.length === 0) {
        return res.status(200).json({ VerificationDocuments: documents || [] });
      }

      res.status(200).json({ VerificationDocuments: documents });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  //delete company document
  async deleteCompanyDocument(req, res) {
    try {
      const companyId = req.params.companyId;
      const documentId = req.params.documentId;

      const document = await VerificationDocuments.findOne({
        CompanyId: companyId,
        _id: documentId,
      });

      if (!document) {
        return res.status(404).json({ message: "Document not found." });
      }

      // Perform a soft delete by setting 'Active' to false
      document.Active = false;
      await document.save();

      res.status(200).json({ message: "Document soft deleted successfully." });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update document URL, change the UploadedBy, and set Validated to false
  async updateDocumentUrlAndResetValidation(req, res) {
    try {
      const companyId = req.params.companyId;
      const documentId = req.params.documentId;
      const { newUrl, newUploadedBy } = req.body;

      // Find the document by companyId and documentId
      const document = await VerificationDocuments.findOne({
        CompanyId: companyId,
        _id: documentId,
      });

      if (!document) {
        return res.status(404).json({ message: "Document not found." });
      }

      // Update the document's URL, UploadedBy and Validated fields
      document.ResourceUrl = newUrl || document.ResourceUrl; // Update URL if provided
      document.UploadedBy = newUploadedBy || document.UploadedBy; // Update the 'UploadedBy' if provided
      document.Validated = false; // Set Validated to false

      // Save the updated document
      await document.save();

      res.status(200).json({
        message:
          "Document URL, UploadedBy updated, and validation reset successfully.",
        VerificationDocuments: document,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  //update company document details
  async updateCompanyDocumentDetail(req, res) {
    try {
      const companyId = req.params.companyId || req.body.companyId;
      const documentId = req.params.documentId;
      const { title, description, category, comments, url, version } = req.body;

      const query = companyId
        ? { CompanyId: companyId, _id: documentId }
        : { _id: documentId };

      const document = await VerificationDocuments.findOne(query);

      if (!document) {
        return res.status(404).json({ message: "Document not found." });
      }

      // Update document details
      document.Title = title || document.Title;
      document.DocumentDescription =
        description || document.DocumentDescription;
      document.Category = category || document.Category;
      document.Comments = comments || document.Comments;
      document.ResourceUrl = url || document.ResourceUrl;
      document.Version = version || document.Version;

      // Save the updated document
      await document.save();

      res.status(200).json({
        message: "Document updated successfully.",
        VerificationDocuments: document,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  //download company document
  async downloadCompanyDocument(req, res) {
    try {
      const companyId = req.params.companyId;
      const documentId = req.params.documentId;

      const document = await VerificationDocuments.findOne({
        CompanyId: companyId,
        _id: documentId,
      });

      if (!document) {
        return res.status(404).json({ message: "Document not found." });
      }

      const fileUrl = document.ResourceUrl; // Assuming ResourceUrl contains the link to download the document

      res.status(200).json({ fileUrl });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new VerificationDocumentsController();
