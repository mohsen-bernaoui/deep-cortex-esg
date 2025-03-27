const ESGDocuments = require("../models/ESGDocuments");
const Company = require("../models/Company");
const User = require("../models/User");
const cloudinary = require("cloudinary").v2;
const fs = require("fs-extra");

// Upload ESG Document
const uploadESGDocument = async (req, res) => {
  try {
    const MAX_FILE_SIZE_MB = 10;
    const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files uploaded" });
    }

    const { uploadedBy, subcategory, subcategoryDoc } = req.params;
    const { companyId, description, type, comments } = req.query;

    if (!uploadedBy || !companyId || !subcategory || !subcategoryDoc) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const company = await Company.findById(companyId);
    if (!company || !company.owner.includes(uploadedBy)) {
      return res.status(403).json({ error: "Unauthorized upload" });
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    const uploadedFiles = await Promise.all(
      req.files.map(async (file) => {
        if (file.size > MAX_FILE_SIZE_BYTES) {
          return res.status(400).json({
            error: "Some files exceed the 10 MB size limit.",
            largeFiles: file.originalname,
          });
        }

        // Upload to Cloudinary
        const result = await cloudinary.uploader.upload(file.path, {
          resource_type: "raw",
          public_id: `${companyId}/${uploadedBy}/${file.originalname}`,
        });

        await fs.unlink(file.path);

        const fileType = type || determineFileType(file.mimetype);

        const newDocument = {
          title: file.originalname,
          description: description,
          size: file.size,
          UploadedBy: uploadedBy,
          active: true,
          type: fileType,
          status: "pending",
          comments: comments,
          url: result.secure_url,
        };

        // Find or create the ESG document for this company
        let esgDocument = await ESGDocuments.findOne({ CompanyId: companyId });

        if (!esgDocument) {
          // Create a new ESG document with the company ID if it doesn't exist
          esgDocument = new ESGDocuments({ CompanyId: companyId });
        }

        // Initialize the subcategory if it doesn't exist
        if (!esgDocument[subcategory]) {
          esgDocument[subcategory] = {};
        }

        // Set the document in the appropriate subcategory and document type
        esgDocument[subcategory][subcategoryDoc] = newDocument;

        // Save the document
        await esgDocument.save();

        return { url: result.secure_url, fileName: file.originalname };
      })
    );

    res.json({ files: uploadedFiles });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get ESG Documents by Company
const getESGDocumentsByCompany = async (req, res) => {
  try {
    const { companyId, userId } = req.params;
    if (!companyId || !userId) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    const company = await Company.findById(companyId);
    if (!company || !company.owner.includes(userId)) {
      return res.status(403).json({ error: "Unauthorized access" });
    }

    const documents = await ESGDocuments.findOne({ CompanyId: companyId });
    if (!documents) {
      // Return an empty document structure instead of an error
      return res.json({});
    }

    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete ESG Document
const deleteESGDocument = async (req, res) => {
  try {
    const { documentId, userId, subcategory, subcategoryDoc } = req.params;

    // Find the document by its ID
    const esgDocument = await ESGDocuments.findOne({
      [`${subcategory}.${subcategoryDoc}._id`]: documentId,
    });

    if (!esgDocument) {
      return res.status(404).json({ error: "Document not found" });
    }

    const companyId = esgDocument._id;
    const company = await Company.findById(companyId);

    if (!company || !company.owner.includes(userId)) {
      return res.status(403).json({ error: "Unauthorized action" });
    }

    // Set the document to null or remove it
    esgDocument[subcategory][subcategoryDoc] = null;
    await esgDocument.save();

    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get all ESG Documents with pagination and filtering
const getAllEsgDocuments = async (req, res) => {
  try {
    let { page = 1, limit = 10, ...filters } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    // This is a complex query since we need to search through nested documents
    // We'll need to use aggregation to flatten the nested structure
    const aggregationPipeline = [
      { $match: {} }, // Initial match stage, can be modified based on filters
      { $unwind: { path: "$subcategories", preserveNullAndEmptyArrays: true } },
      {
        $unwind: {
          path: "$subcategories.documents",
          preserveNullAndEmptyArrays: true,
        },
      },
      { $skip: (page - 1) * limit },
      { $limit: limit },
      {
        $group: {
          _id: "$_id",
          documents: { $push: "$subcategories.documents" },
        },
      },
    ];

    // Apply filters if provided
    if (filters.status) {
      aggregationPipeline[0].$match["subcategories.documents.status"] =
        filters.status;
    }
    if (filters.uploadedBy) {
      aggregationPipeline[0].$match["subcategories.documents.UploadedBy"] =
        filters.uploadedBy;
    }

    const documents = await ESGDocuments.aggregate(aggregationPipeline);

    // Count total documents for pagination
    const countPipeline = [
      { $match: aggregationPipeline[0].$match },
      { $unwind: { path: "$subcategories", preserveNullAndEmptyArrays: true } },
      {
        $unwind: {
          path: "$subcategories.documents",
          preserveNullAndEmptyArrays: true,
        },
      },
      { $count: "total" },
    ];

    const countResult = await ESGDocuments.aggregate(countPipeline);
    const totalDocuments = countResult.length > 0 ? countResult[0].total : 0;

    res.json({
      documents: documents.length > 0 ? documents[0].documents : [],
      page,
      totalPages: Math.ceil(totalDocuments / limit),
      totalDocuments,
    });
  } catch (error) {
    console.error("Get all documents error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get ESG Documents statistics
const getEsgDocumentsStats = async (req, res) => {
  try {
    const { companyId } = req.params;

    // We need to use aggregation to count documents across the nested structure
    const aggregationPipeline = [
      { $match: companyId ? { CompanyId: companyId } : {} },
      { $unwind: { path: "$subcategories", preserveNullAndEmptyArrays: true } },
      {
        $unwind: {
          path: "$subcategories.documents",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $group: {
          _id: "$subcategories.documents.status",
          count: { $sum: 1 },
        },
      },
    ];

    const stats = await ESGDocuments.aggregate(aggregationPipeline);

    res.json(stats);
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update ESG Document status
const updateEsgDocumentStatus = async (req, res) => {
  try {
    const { documentId, userId } = req.params;
    const { status, comments, subcategory, subcategoryDoc } = req.body;

    if (!documentId || !userId || !status || !subcategory || !subcategoryDoc) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Check if user has permission
    const user = await User.findById(userId);
    if (!user || (user.role !== "superadmin" && user.role !== "owner")) {
      return res.status(403).json({ error: "Unauthorized action" });
    }

    // Find and update the document
    const document = await ESGDocuments.findOneAndUpdate(
      {
        [`${subcategory}.${subcategoryDoc}._id`]: documentId,
      },
      {
        $set: {
          [`${subcategory}.${subcategoryDoc}.status`]: status,
          [`${subcategory}.${subcategoryDoc}.comments`]: comments || "",
        },
      },
      { new: true }
    );

    if (!document) {
      return res.status(404).json({ error: "Document not found" });
    }

    res.json({
      message: "Document status updated successfully",
      document: document[subcategory][subcategoryDoc],
    });
  } catch (error) {
    console.error("Update status error:", error);
    res.status(500).json({ error: error.message });
  }
};
// Update ESG Document description
const updateEsgDocumentDescription = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { description, subcategory, subcategoryDoc } = req.body;

    if (!documentId || !subcategory || !subcategoryDoc) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Find and update the document
    const document = await ESGDocuments.findOneAndUpdate(
      {
        [`${subcategory}.${subcategoryDoc}._id`]: documentId,
      },
      {
        $set: {
          [`${subcategory}.${subcategoryDoc}.description`]: description || "",
        },
      },
      { new: true }
    );

    if (!document) {
      return res.status(404).json({ error: "Document not found" });
    }

    res.json({
      message: "Document description updated successfully",
      document: document[subcategory][subcategoryDoc],
    });
  } catch (error) {
    console.error("Update description error:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  uploadESGDocument,
  getESGDocumentsByCompany,
  deleteESGDocument,
  getAllEsgDocuments,
  getEsgDocumentsStats,
  updateEsgDocumentStatus,
  updateEsgDocumentDescription,
};
// Determine file type based on MIME type
const determineFileType = (mimeType) => {
  if (mimeType.includes("pdf")) return "PDF";
  if (mimeType.includes("msword") || mimeType.includes("wordprocessingml"))
    return "Word";
  if (mimeType.includes("spreadsheet") || mimeType.includes("excel"))
    return "Excel";
  if (mimeType.includes("csv")) return "CSV";
  return "Other";
};
