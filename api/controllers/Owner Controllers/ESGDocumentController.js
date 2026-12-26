const mongoose = require("mongoose");
const SocialDocuments = require("../../models/Company/Documents/E S G/Social Documents");
const GovernanceDocuments = require("../../models/Company/Documents/E S G/Gouvernance Documents");
const EnviromentDocuments = require("../../models/Company/Documents/E S G/Enviroment Documents");
const ESGDocuments = require("../../models/Company/Documents/ESG Documents");
const Company = require("../../models/Company/Company");
const { uploadFiles } = require("../../utils/Upload Document");
const Owner = require("../../models/Company/Roles/Owner");

class ESGDocumentController {
  // Upload ESG document
  async uploadESGDocument(req, res) {
    try {
      const companyId = req.body.companyId;
      const uploadedBy = req.body.uploadedBy;
      const {
        title,
        category,
        subcategory,
        field,
        quarter,
        year,
        documentDescription,
      } = req.body;

      const file = req.file;

      // Validate inputs
      if (
        !companyId ||
        !uploadedBy ||
        !category ||
        !subcategory ||
        !field ||
        !quarter ||
        !year ||
        !title
      ) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const validCategories = ["Social", "Environment", "Governance"];
      if (!validCategories.includes(category)) {
        return res.status(400).json({ error: "Invalid category" });
      }

      // Get the correct model
      const Model = {
        Social: SocialDocuments,
        Environment: EnviromentDocuments,
        Governance: GovernanceDocuments,
      }[category];

      if (!Model) {
        return res.status(400).json({ error: "Invalid category" });
      }

      // Upload file
      const uploadedFile = await uploadFiles(file, companyId, uploadedBy);
      if (Array.isArray(uploadedFile)) {
        return res
          .status(500)
          .json({ error: "Expected single file but got array" });
      }

      const owner = await Owner.findOne({ UserId: uploadedBy });
      if (!owner) {
        return res.status(404).json({ error: "Owner not found" });
      }

      // Create document data
      const documentData = {
        CompanyId: companyId,
        Title: title,
        DocumentDescription: documentDescription,
        Size: uploadedFile.size,
        UploadedBy: owner._id,
        ResourceUrl: uploadedFile.url,
        Type: uploadedFile.type,
        Quarter: quarter,
        Year: year,
        AccessControl: [owner._id],
        Status: "pending",
      };

      // Update category document
      const updateQuery = {
        $push: {
          [`${subcategory}.${field}`]: documentData,
        },
      };

      const options = { upsert: true, new: true };
      const categoryDoc = await Model.findOneAndUpdate(
        { CompanyId: companyId },
        updateQuery,
        options
      );

      // Update ESGDocuments reference
      const updateField = {
        Social: "Social",
        Environment: "Environnement",
        Governance: "Gouvernance",
      }[category];

      const esgDoc = await ESGDocuments.findOneAndUpdate(
        { CompanyId: companyId },
        { [updateField]: categoryDoc._id },
        { upsert: true, new: true }
      );

      // Update Company reference
      await Company.findByIdAndUpdate(
        companyId,
        { $addToSet: { OrganizationDocument: { EsgDocuments: esgDoc._id } } },
        { upsert: true }
      );

      res.status(201).json({
        message: "Document uploaded successfully",
        Document: documentData,
        CategoryDocument: categoryDoc,
        EsgDocuments: esgDoc,
      });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  }
  // Get ESG document status
  async getESGDocumentStatus(req, res) {
    try {
      const documentId = req.params.documentId || req.query.documentId;
      const companyId = req.params.companyId || req.query.companyId;

      const categories = [
        SocialDocuments,
        EnviromentDocuments,
        GovernanceDocuments,
      ];
      let foundDoc = null;

      for (const Model of categories) {
        const docs = await Model.findOne({ CompanyId: companyId });
        if (docs) {
          const subcategories = docs.toObject();
          delete subcategories._id;
          delete subcategories.CompanyId;
          delete subcategories.createdAt;
          delete subcategories.updatedAt;
          delete subcategories.__v;

          for (const subcatKey of Object.keys(subcategories)) {
            const fields = subcategories[subcatKey];
            for (const fieldKey of Object.keys(fields)) {
              const docsArray = docs[subcatKey][fieldKey];
              const doc = docsArray.id(documentId);
              if (doc) {
                foundDoc = doc;
                break;
              }
            }
            if (foundDoc) break;
          }
        }
        if (foundDoc) break;
      }

      if (!foundDoc) {
        return res.status(404).json({ error: "Document not found" });
      }

      res.status(200).json({ status: foundDoc.Status });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // View ESG document details
  async viewESGDocument(req, res) {
    try {
      const documentId = req.params.documentId;
      const companyId = req.params.companyId || req.query.companyId;

      const categories = [
        SocialDocuments,
        EnviromentDocuments,
        GovernanceDocuments,
      ];
      let foundDoc = null;

      for (const Model of categories) {
        // Without a company, look only in the caller's own.
        for (const docs of await Model.find({ CompanyId: companyId || { $in: req.account.companies } })) {
          const subcategories = docs.toObject();
          delete subcategories._id;
          delete subcategories.CompanyId;
          delete subcategories.createdAt;
          delete subcategories.updatedAt;
          delete subcategories.__v;

          for (const subcatKey of Object.keys(subcategories)) {
            const fields = subcategories[subcatKey];
            for (const fieldKey of Object.keys(fields)) {
              const docsArray = docs[subcatKey][fieldKey];
              const doc = docsArray.id(documentId);
              if (doc) {
                foundDoc = doc;
                break;
              }
            }
            if (foundDoc) break;
          }
        }
        if (foundDoc) break;
      }

      if (!foundDoc) {
        return res.status(404).json({ error: "Document not found" });
      }

      res.status(200).json(foundDoc);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // List all ESG documents
  async listESGDocuments(req, res) {
    try {
      const companyId = req.params.companyId;

      const social = await SocialDocuments.findOne({ CompanyId: companyId });
      const environment = await EnviromentDocuments.findOne({
        CompanyId: companyId,
      });
      const governance = await GovernanceDocuments.findOne({
        CompanyId: companyId,
      });

      const extractDocuments = (doc, category) => {
        if (!doc) return [];
        const result = [];
        const subcategories = doc.toObject();
        delete subcategories._id;
        delete subcategories.CompanyId;
        delete subcategories.createdAt;
        delete subcategories.updatedAt;
        delete subcategories.__v;

        for (const subcatKey of Object.keys(subcategories)) {
          const fields = subcategories[subcatKey];
          for (const fieldKey of Object.keys(fields)) {
            const docsArray = fields[fieldKey];
            docsArray.forEach((doc) => {
              result.push({
                ...doc,
                category,
                subcategory: subcatKey,
                field: fieldKey,
              });
            });
          }
        }
        return result;
      };

      const documents = [
        ...extractDocuments(social, "Social"),
        ...extractDocuments(environment, "Environment"),
        ...extractDocuments(governance, "Governance"),
      ];

      res.status(200).json(documents);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Delete ESG document
  async deleteESGDocument(req, res) {
    try {
      const documentId = req.params.documentId || req.body.documentId;
      const companyId = req.params.companyId || req.body.companyId;
      if (!companyId) return res.status(400).json({ message: "companyId is required" });

      const categories = [
        SocialDocuments,
        EnviromentDocuments,
        GovernanceDocuments,
      ];
      let deleted = false;

      for (const Model of categories) {
        const docs = await Model.findOne({ CompanyId: companyId });
        if (docs) {
          let modified = false;
          const subcategories = docs.toObject();
          delete subcategories._id;
          delete subcategories.CompanyId;
          delete subcategories.createdAt;
          delete subcategories.updatedAt;
          delete subcategories.__v;

          for (const subcatKey of Object.keys(subcategories)) {
            const fields = subcategories[subcatKey];
            for (const fieldKey of Object.keys(fields)) {
              const docsArray = docs[subcatKey][fieldKey];
              const index = docsArray.findIndex(
                (d) => d._id.toString() === documentId
              );
              if (index !== -1) {
                docsArray.splice(index, 1);
                modified = true;
                break;
              }
            }
            if (modified) {
              await docs.save();
              deleted = true;
              break;
            }
          }
          if (deleted) break;
        }
      }

      if (!deleted) {
        return res.status(404).json({ error: "Document not found" });
      }

      res.status(200).json({ message: "Document deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update ESG document details
  async updateESGDocument(req, res) {
    try {
      const documentId = req.params.documentId || req.body.documentId;
      const companyId = req.params.companyId || req.body.companyId;
      if (!companyId) return res.status(400).json({ message: "companyId is required" });
      const { companyId: _c, documentId: _d, category, subCategory, ...updates } = req.body;
      // Approval belongs to the reviewer, not to the company that uploaded.
      delete updates.Status;
      delete updates.ReviewedBy;
      delete updates._id;

      const categories = [
        SocialDocuments,
        EnviromentDocuments,
        GovernanceDocuments,
      ];
      let updatedDoc = null;

      for (const Model of categories) {
        const docs = await Model.findOne({ CompanyId: companyId });
        if (docs) {
          const subcategories = docs.toObject();
          delete subcategories._id;
          delete subcategories.CompanyId;
          delete subcategories.createdAt;
          delete subcategories.updatedAt;
          delete subcategories.__v;

          for (const subcatKey of Object.keys(subcategories)) {
            const fields = subcategories[subcatKey];
            for (const fieldKey of Object.keys(fields)) {
              const docsArray = docs[subcatKey][fieldKey];
              const docIndex = docsArray.findIndex(
                (d) => d._id.toString() === documentId
              );
              if (docIndex !== -1) {
                Object.assign(docsArray[docIndex], updates);
                await docs.save();
                updatedDoc = docsArray[docIndex];
                break;
              }
            }
            if (updatedDoc) break;
          }
        }
        if (updatedDoc) break;
      }

      if (!updatedDoc) {
        return res.status(404).json({ error: "Document not found" });
      }

      res.status(200).json(updatedDoc);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Download ESG document
  async downloadESGDocument(req, res) {
    try {
      const documentId = req.params.documentId;
      const companyId = req.params.companyId;

      const categories = [
        SocialDocuments,
        EnviromentDocuments,
        GovernanceDocuments,
      ];
      let foundDoc = null;

      for (const Model of categories) {
        const docs = await Model.findOne({ CompanyId: companyId });
        if (docs) {
          const subcategories = docs.toObject();
          delete subcategories._id;
          delete subcategories.CompanyId;
          delete subcategories.createdAt;
          delete subcategories.updatedAt;
          delete subcategories.__v;

          for (const subcatKey of Object.keys(subcategories)) {
            const fields = subcategories[subcatKey];
            for (const fieldKey of Object.keys(fields)) {
              const docsArray = docs[subcatKey][fieldKey];
              const doc = docsArray.id(documentId);
              if (doc) {
                foundDoc = doc;
                break;
              }
            }
            if (foundDoc) break;
          }
        }
        if (foundDoc) break;
      }

      if (!foundDoc) {
        return res.status(404).json({ error: "Document not found" });
      }

      res.redirect(foundDoc.url);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ESGDocumentController();
