const mongoose = require("mongoose");
const SocialDocuments = require("../../models/Company/Documents/E S G/Social Documents");
const GovernanceDocuments = require("../../models/Company/Documents/E S G/Gouvernance Documents");
const EnviromentDocuments = require("../../models/Company/Documents/E S G/Enviroment Documents");
const ESGDocuments = require("../../models/Company/Documents/ESG Documents");
const Company = require("../../models/Company/Company");
const { uploadFiles } = require("../../utils/Upload Document");

class ESGDocumentController {
  // Upload ESG document
  async uploadESGDocument(req, res) {
    try {
      const companyId = req.params.companyId;
      const uploadedBy = req.params.id;
      const { category, subcategory, field } = req.body;
      const files = req.files;

      // Validate category, subcategory, and field
      const validCategories = ["Social", "Environment", "Governance"];
      if (!validCategories.includes(category)) {
        return res.status(400).json({ error: "Invalid category" });
      }

      // Determine the correct model based on category
      let Model;
      switch (category) {
        case "Social":
          Model = SocialDocuments;
          break;
        case "Environment":
          Model = EnviromentDocuments;
          break;
        case "Governance":
          Model = GovernanceDocuments;
          break;
        default:
          return res.status(400).json({ error: "Invalid category" });
      }

      // Upload files to Cloudinary
      const uploadedFiles = await uploadFiles(files, companyId, uploadedBy);

      // Find or create the category document
      let categoryDoc = await Model.findOne({ CompanyId: companyId });
      if (!categoryDoc) {
        categoryDoc = new Model({ CompanyId: companyId });
      }

      // Ensure the subcategory and field exist
      if (!categoryDoc[subcategory]) {
        categoryDoc[subcategory] = {};
      }
      if (!categoryDoc[subcategory][field]) {
        categoryDoc[subcategory][field] = [];
      }

      // Add new documents to the field
      categoryDoc[subcategory][field].push(...uploadedFiles);
      await categoryDoc.save();

      // Update ESGDocuments reference
      let esgDoc = await ESGDocuments.findOne({ CompanyId: companyId });
      if (!esgDoc) {
        esgDoc = new ESGDocuments({ CompanyId: companyId });
      }

      switch (category) {
        case "Social":
          esgDoc.Social = categoryDoc._id;
          break;
        case "Environment":
          esgDoc.Environnement = categoryDoc._id;
          break;
        case "Governance":
          esgDoc.Gouvernance = categoryDoc._id;
          break;
      }

      await esgDoc.save();

      // Update Company's OrganizationDocument if needed
      const company = await Company.findById(companyId);
      if (!company.OrganizationDocument.some((doc) => doc.EsgDocuments)) {
        company.OrganizationDocument.push({ EsgDocuments: esgDoc._id });
        await company.save();
      }

      res.status(201).json({
        message: "Documents uploaded successfully",
        data: uploadedFiles,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get ESG document status
  async getESGDocumentStatus(req, res) {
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

      res.status(200).json({ status: foundDoc.Status });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // View ESG document details
  async viewESGDocument(req, res) {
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
      const documentId = req.params.documentId;
      const companyId = req.params.companyId;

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
      const documentId = req.params.documentId;
      const companyId = req.params.companyId;
      const updates = req.body;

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
