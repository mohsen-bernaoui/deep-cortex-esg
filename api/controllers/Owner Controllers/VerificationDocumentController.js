const VerificationDocuments = require("../../models/Company/Documents/Verification Documents");
const { uploadFiles } = require("../../utils/Upload Document");
class VerificationDocumentsController {
  //upload company document
  async uploadCompanyDocument(req, res) {
    try {
      const companyId = req.params.companyId;
      const uploadedBy = req.params.uploadedBy;

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ error: "No files uploaded." });
      }

      // Upload files using the helper function
      const uploadedFiles = await uploadFiles(req.files, companyId, uploadedBy);

      // Create document entries for each uploaded file
      const verificationDocuments = uploadedFiles.map((file) => ({
        UploadedBy: uploadedBy,
        CompanyId: companyId,
        ResourceUrl: file.url,
        Title: file.originalName,
        Category: req.body.category, // Assuming category comes from request body
        DocumentDescription: req.body.description,
        Comments: req.body.comments,
        Type: file.type,
        Size: file.size,
        Extension: file.originalName.split(".").pop(),
        Validated: false,
      }));

      // Insert the documents into the database
      await VerificationDocuments.insertMany(verificationDocuments);

      res.status(200).json({
        message: "Files uploaded successfully",
        VerificationDocuments: verificationDocuments,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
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

      const document = await VerificationDocuments.findOne({
        CompanyId: companyId,
        _id: documentId,
      })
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
      }).sort({ createdAt: -1 });

      if (!documents || documents.length === 0) {
        return res.status(200).json({ documents: [] });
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
      const companyId = req.params.companyId;
      const documentId = req.params.documentId;
      const { title, description, category, comments, url, version } = req.body;

      const document = await VerificationDocuments.findOne({
        CompanyId: companyId,
        _id: documentId,
      });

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
