const CompanyVerificationSchemas = require("../models/CompanyVerificationDocuments");
const Company = require("../models/Company");
const User = require("../models/User");
const cloudinary = require("cloudinary").v2;
const fs = require("fs-extra");

const uploadDocuments = async (req, res) => {
  try {
    const MAX_FILE_SIZE_MB = 10;
    const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files uploaded" });
    }

    const { uploadedBy } = req.params;
    const { companyId, docDescription } = req.query;

    if (!uploadedBy || !companyId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const company = await Company.findById(companyId);
    if (!company || !company.owner.includes(uploadedBy)) {
      return res.status(403).json({
        error: "User is not authorized to upload documents for this company",
      });
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    const allowedFiles = [];
    const largeFiles = [];

    req.files.forEach((file) => {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        largeFiles.push(file.originalname);
      } else {
        allowedFiles.push(file);
      }
    });

    if (largeFiles.length > 0) {
      return res.status(400).json({
        error: "Some files exceed the 10 MB size limit.",
        largeFiles: largeFiles,
      });
    }

    const uploadPromises = allowedFiles.map(async (file) => {
      const fileExtension = file.originalname.split(".").pop();

      const result = await cloudinary.uploader.upload(file.path, {
        resource_type: "raw",
        public_id: `${companyId}/${uploadedBy}/${file.originalname}`,
      });

      await fs.unlink(file.path);

      let fileType = "Other";
      if (file.mimetype.includes("pdf")) fileType = "PDF";
      else if (
        file.mimetype.includes("msword") ||
        file.mimetype.includes("wordprocessingml")
      )
        fileType = "Word";
      else if (
        file.mimetype.includes("spreadsheet") ||
        file.mimetype.includes("excel")
      )
        fileType = "Excel";
      else if (file.mimetype.includes("csv")) fileType = "CSV";

      const newDocument = new CompanyVerificationSchemas({
        UploadedBy: uploadedBy,
        CompanyId: companyId,
        URL: result.secure_url,
        title: file.originalname,
        type: fileType,
        size: file.size,
        extension: fileExtension,
        Doc_Description: docDescription,
      });

      await newDocument.save();
      return { url: result.secure_url, fileName: file.originalname };
    });

    const uploadedFiles = await Promise.all(uploadPromises);

    res.json({ files: uploadedFiles });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getDocumentsByCompany = async (req, res) => {
  try {
    const { CompanyId, UserId } = req.params;
    if (!CompanyId || !UserId) {
      return res
        .status(400)
        .json({ error: "CompanyId and UserId are required" });
    }
    const company = await Company.findById(CompanyId);
    if (!company || !company.owner.includes(UserId)) {
      return res.status(403).json({
        error: "User is not authorized to view documents for this company",
      });
    }
    const documents = await CompanyVerificationSchemas.find({
      CompanyId: company._id,
    });
    if (!documents)
      return res.status(404).json({ error: "Documents not found" });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteDocumentSuperAdmin = async (req, res) => {
  try {
    const { DocumentId, UserId } = req.params;
    const document = await CompanyVerificationSchemas.findById(DocumentId);
    const company = await Company.findById(document.CompanyId);
    const user = await User.findById(UserId);
    if (user.role !== "superadmin") {
      return res.status(403).json({
        error: "User is not authorized to delete this document",
      });
    }
    if (!company.organizationDocument.includes(DocumentId)) {
      return res.status(404).json({ error: "Document not found" });
    }
    const index = company.organizationDocument.indexOf(DocumentId);
    company.organizationDocument.splice(index, 1);
    await company.save();
    if (!document) return res.status(404).json({ error: "Document not found" });

    await cloudinary.uploader.destroy(document.URL);
    await Document.findByIdAndDelete(DocumentId);
    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteDocumentOwner = async (req, res) => {
  try {
    const { DocumentId, UserId } = req.params;
    const document = await CompanyVerificationSchemas.findById(DocumentId);
    const company = await Company.findById(document.CompanyId);
    if (!company || !company.owner.includes(UserId)) {
      return res.status(403).json({
        error: "User is not authorized to delete this document",
      });
    }
    if (!document) return res.status(404).json({ error: "Document not found" });

    await CompanyVerificationSchemas.findByIdAndUpdate(DocumentId, {
      active: false,
    });
    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const downloadDocument = async (req, res) => {
  try {
    const { DocumentId, UserId } = req.params;
    const document = await CompanyVerificationSchemas.findById(DocumentId);

    if (!document) return res.status(404).json({ error: "Document not found" });
    const user = await User.findById(UserId);
    if (!user || (user.role !== "owner" && user.role !== "superadmin")) {
      return res.status(403).json({
        error: "User is not authorized to download this document",
      });
    }

    const file = await cloudinary.uploader.download(document.URL);
    res.json(file);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
module.exports = {
  uploadDocuments,
  deleteDocumentSuperAdmin,
  getDocumentsByCompany,
  deleteDocumentOwner,
  downloadDocument,
};
