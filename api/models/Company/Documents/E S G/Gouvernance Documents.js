const mongoose = require("mongoose");
const DocumentSchema = require("./Document Schema");
const GovernanceDocumentsSchema = new mongoose.Schema(
  {
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    DiversiteDirigeants: {
      documentsDiversiteCA: [DocumentSchema],
      rapportsDiversite: [DocumentSchema],
      plansDiversite: [DocumentSchema],
    },
    IndependanceCA: {
      statutsEntreprise: [DocumentSchema],
      comptesRendusReunionsCA: [DocumentSchema],
      documentsDiversiteCA: [DocumentSchema],
    },
    RemunerationDirigeants: {
      grillesRemunerationBonus: [DocumentSchema],
      rapportsAnnuelsRemuneration: [DocumentSchema],
      politiqueTransparenceSalariale: [DocumentSchema],
    },
    AccordsNegociations: {
      conventionsCollectives: [DocumentSchema],
      accordsConditionsTravail: [DocumentSchema],
      rapportsDialogueSocial: [DocumentSchema],
    },
    EvaluationFournisseurs: {
      contratsAppelsOffresFournisseurs: [DocumentSchema],
      auditsFournisseurs: [DocumentSchema],
      evaluationResponsabiliteFournisseurs: [DocumentSchema],
    },
    EthiqueLutteCorruption: {
      codeEthiqueConduite: [DocumentSchema],
      declarationsConformiteLoiCorruption: [DocumentSchema],
      proceduresGestionConflitsInterets: [DocumentSchema],
      rapportsAuditsAntiCorruption: [DocumentSchema],
    },
    ProtectionDonnees: {
      politiqueConfidentialite: [DocumentSchema],
      attestationsConformiteRGPD: [DocumentSchema],
      registreIncidentsCybersecurite: [DocumentSchema],
      plansReponseCybersecurite: [DocumentSchema],
    },
    PrinceEgalite: {
      EvaluationConformuteReglementaire: [DocumentSchema],
    },
    ImplicationPartiesPrenantes: {
      chartesEngagements: [DocumentSchema],
      rapportsImplicationPartiesPrenantes: [DocumentSchema],
    },
    AchatsResponsables: {
      politiquesAchats: [DocumentSchema],
      engagementsMateriauxDurables: [DocumentSchema],
      auditsApprovisionnementDurable: [DocumentSchema],
    },
    ReportingESG: {
      rapportsRSEDD: [DocumentSchema],
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model(
  "GovernanceDocuments",
  GovernanceDocumentsSchema
);
