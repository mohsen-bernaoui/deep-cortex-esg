const ESGDocuments = require("../../models/Company/Documents/ESG Documents");
const EnviromentDocuments = require("../../models/Company/Documents/E S G/Enviroment Documents");
const SocialDocuments = require("../../models/Company/Documents/E S G/Social Documents");
const GovernanceDocuments = require("../../models/Company/Documents/E S G/Gouvernance Documents");
const Company = require("../../models/Company/Company");
const CompanyInformation = require("../../models/Company/Company Information/Company Information");
const Owner = require("../../models/Company/Roles/Owner");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class EsgDocumentController {
  // Validate ESG document
  async validateDocument(req, res) {
    try {
      const { documentId, documentType } = req.params;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Validated": true,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Validated": true,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Validated": true,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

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

      res.status(200).json({
        success: true,
        Document: document,
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Approve ESG document
  async approveDocument(req, res) {
    try {
      const { documentId, documentType } = req.params;
      const { comments } = req.body;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Status":
                  "approved",
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Comments":
                  comments || "",
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].ReviewDate":
                  new Date(),
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Status":
                  "approved",
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Comments":
                  comments || "",
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].ReviewDate":
                  new Date(),
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Status":
                  "approved",
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Comments":
                  comments || "",
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].ReviewDate":
                  new Date(),
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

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

  // Reject ESG document
  async rejectDocument(req, res) {
    try {
      const { documentId, documentType } = req.params;
      const { comments } = req.body;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Status":
                  "rejected",
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Comments":
                  comments || "",
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].ReviewDate":
                  new Date(),
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Status":
                  "rejected",
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Comments":
                  comments || "",
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].ReviewDate":
                  new Date(),
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Status":
                  "rejected",
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Comments":
                  comments || "",
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].ReviewDate":
                  new Date(),
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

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

  // Archive document
  async archiveDocument(req, res) {
    try {
      const { documentId, documentType } = req.params;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Active": false,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Active": false,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Active": false,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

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
      const { documentId, documentType } = req.params;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$[elem].Active": true,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$[elem].Active": true,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $set: {
                "DiversiteDirigeants.documentsDiversiteCA.$[elem].Active": true,
              },
            },
            {
              arrayFilters: [{ "elem._id": documentId }],
              new: true,
            }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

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

  // Permanently delete document
  async deleteDocument(req, res) {
    try {
      const { documentId, documentType } = req.params;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $pull: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant": {
                  _id: documentId,
                },
              },
            },
            { new: true }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $pull: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales": {
                  _id: documentId,
                },
              },
            },
            { new: true }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            { CompanyId: req.body.companyId },
            {
              $pull: {
                "DiversiteDirigeants.documentsDiversiteCA": { _id: documentId },
              },
            },
            { new: true }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

      if (!document) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      res.status(200).json({
        success: true,
        message: "Document permanently deleted",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get document details
  async getDocumentDetails(req, res) {
    try {
      const { documentId, documentType } = req.params;

      let document;
      let foundDoc;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOne({
            CompanyId: req.body.companyId,
          });
          foundDoc =
            document.ConsommationEnergetique.facturesElectriciteGazCarburant.id(
              documentId
            );
          break;
        case "social":
          document = await SocialDocuments.findOne({
            CompanyId: req.body.companyId,
          });
          foundDoc =
            document.RemunerationEgalite.bulletinsPaieGrillesSalariales.id(
              documentId
            );
          break;
        case "governance":
          document = await GovernanceDocuments.findOne({
            CompanyId: req.body.companyId,
          });
          foundDoc =
            document.DiversiteDirigeants.documentsDiversiteCA.id(documentId);
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

      if (!foundDoc) {
        return res
          .status(404)
          .json({ success: false, message: "Document not found" });
      }

      // Get related data
      const company = await Company.findById(document.CompanyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: document.CompanyId,
      });
      const uploadedBy = await Owner.findById(foundDoc.UploadedBy);
      const user = await User.findById(uploadedBy.UserId).select("-Password");
      const userInformation = await UserInformation.findOne({
        UserId: uploadedBy.UserId,
      });

      res.status(200).json({
        success: true,
        Document: foundDoc,
        Company: company,
        CompanyInformation: companyInformation,
        User: user,
        UserInformation: userInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get all documents (with filters)
  async getAllDocuments(req, res) {
    try {
      const {
        companyId,
        documentType,
        status,
        active,
        page = 1,
        limit = 10,
      } = req.query;

      let documents = [];
      let count = 0;

      switch (documentType) {
        case "environment":
          const envDoc = await EnviromentDocuments.findOne({
            CompanyId: companyId,
          });
          documents = envDoc
            ? envDoc.ConsommationEnergetique.facturesElectriciteGazCarburant
            : [];
          break;
        case "social":
          const socialDoc = await SocialDocuments.findOne({
            CompanyId: companyId,
          });
          documents = socialDoc
            ? socialDoc.RemunerationEgalite.bulletinsPaieGrillesSalariales
            : [];
          break;
        case "governance":
          const govDoc = await GovernanceDocuments.findOne({
            CompanyId: companyId,
          });
          documents = govDoc
            ? govDoc.DiversiteDirigeants.documentsDiversiteCA
            : [];
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

      // Apply filters
      if (status) {
        documents = documents.filter((doc) => doc.Status === status);
      }
      if (active !== undefined) {
        const activeBool = active === "true";
        documents = documents.filter((doc) => doc.Active === activeBool);
      }

      count = documents.length;
      documents = documents.slice((page - 1) * limit, page * limit);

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
      const { documentId, documentType } = req.params;
      const updateData = req.body;

      let document;
      switch (documentType) {
        case "environment":
          document = await EnviromentDocuments.findOneAndUpdate(
            {
              CompanyId: req.body.companyId,
              "ConsommationEnergetique.facturesElectriciteGazCarburant._id":
                documentId,
            },
            {
              $set: {
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$.Title":
                  updateData.Title,
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$.DocumentDescription":
                  updateData.DocumentDescription,
                "ConsommationEnergetique.facturesElectriciteGazCarburant.$.Comments":
                  updateData.Comments,
              },
            },
            { new: true }
          );
          break;
        case "social":
          document = await SocialDocuments.findOneAndUpdate(
            {
              CompanyId: req.body.companyId,
              "RemunerationEgalite.bulletinsPaieGrillesSalariales._id":
                documentId,
            },
            {
              $set: {
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$.Title":
                  updateData.Title,
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$.DocumentDescription":
                  updateData.DocumentDescription,
                "RemunerationEgalite.bulletinsPaieGrillesSalariales.$.Comments":
                  updateData.Comments,
              },
            },
            { new: true }
          );
          break;
        case "governance":
          document = await GovernanceDocuments.findOneAndUpdate(
            {
              CompanyId: req.body.companyId,
              "DiversiteDirigeants.documentsDiversiteCA._id": documentId,
            },
            {
              $set: {
                "DiversiteDirigeants.documentsDiversiteCA.$.Title":
                  updateData.Title,
                "DiversiteDirigeants.documentsDiversiteCA.$.DocumentDescription":
                  updateData.DocumentDescription,
                "DiversiteDirigeants.documentsDiversiteCA.$.Comments":
                  updateData.Comments,
              },
            },
            { new: true }
          );
          break;
        default:
          return res
            .status(400)
            .json({ success: false, message: "Invalid document type" });
      }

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

  // Get ESG summary for company
  async getEsgSummary(req, res) {
    try {
      const { companyId } = req.params;

      const esgDoc = await ESGDocuments.findOne({ CompanyId: companyId });
      const environment = await EnviromentDocuments.findOne({
        CompanyId: companyId,
      });
      const social = await SocialDocuments.findOne({ CompanyId: companyId });
      const governance = await GovernanceDocuments.findOne({
        CompanyId: companyId,
      });
      const company = await Company.findById(companyId);
      const companyInformation = await CompanyInformation.findOne({
        CompanyId: companyId,
      });

      if (!esgDoc || !environment || !social || !governance) {
        return res
          .status(404)
          .json({
            success: false,
            message: "ESG data not found for this company",
          });
      }

      // Count validated documents
      const envValidated = countValidatedDocuments(environment);
      const socialValidated = countValidatedDocuments(social);
      const govValidated = countValidatedDocuments(governance);

      res.status(200).json({
        success: true,
        ESGDocuments: esgDoc,
        Environment: {
          documents: environment,
          validatedCount: envValidated,
          validationPercentage: Math.round(
            (envValidated / countTotalDocuments(environment)) * 100
          ),
        },
        Social: {
          documents: social,
          validatedCount: socialValidated,
          validationPercentage: Math.round(
            (socialValidated / countTotalDocuments(social)) * 100
          ),
        },
        Governance: {
          documents: governance,
          validatedCount: govValidated,
          validationPercentage: Math.round(
            (govValidated / countTotalDocuments(governance)) * 100
          ),
        },
        Company: company,
        CompanyInformation: companyInformation,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

// Helper functions (kept simple as requested)
function countValidatedDocuments(doc) {
  let count = 0;
  for (const section in doc.toObject()) {
    if (Array.isArray(doc[section])) {
      doc[section].forEach((item) => {
        if (item.Validated) count++;
      });
    }
  }
  return count;
}

function countTotalDocuments(doc) {
  let count = 0;
  for (const section in doc.toObject()) {
    if (Array.isArray(doc[section])) {
      count += doc[section].length;
    }
  }
  return count;
}

module.exports = new EsgDocumentController();
