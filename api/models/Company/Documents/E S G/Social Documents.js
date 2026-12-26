const mongoose = require("mongoose");
const DocumentSchema = require("./Document Schema");
const SocialDocumentsSchema = new mongoose.Schema(
  {
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    RemunerationEgalite: {
      bulletinsPaieGrillesSalariales: [DocumentSchema],
      rapportsStructureSalaires: [DocumentSchema],
      statistiquesRepartitionHommesFemmes: [DocumentSchema],
      politiqueEgaliteSalariale: [DocumentSchema],
    },
    EmploiDiversite: {
      registrePersonnel: [DocumentSchema],
      contratsTravailFichesPoste: [DocumentSchema],
      rapportsRHEvolutionEffectifs: [DocumentSchema],
      programmesDiversiteInclusion: [DocumentSchema],
    },
    DiversiteEgaliteDesChances: {
      chartesDiversiteInclusion: [DocumentSchema],
      rapportsEgaliteChances: [DocumentSchema],
      certificationsDiversiteInclusion: [DocumentSchema],
    },
    LutteDiscrimination: {
      codeConduiteInterne: [DocumentSchema],
      rapportsPlaintesDiscrimination: [DocumentSchema],
      politiquesInclusionDiversite: [DocumentSchema],
      procéduresSignalementHarcelement: [DocumentSchema],
    },
    SanteSecuriteTravail: {
      registreAccidentsTravail: [DocumentSchema],
      proceduresSST: [DocumentSchema],
      rapportsCNAM: [DocumentSchema],
      certificationsSecuriteISO: [DocumentSchema],
    },
    PolitiqueGeneralSST: {
      politiqueEliminationTravailForceEnfants: [DocumentSchema],
      communicationPolitiqueFournisseursClients: [DocumentSchema],
    },
    DroitsHommeTravail: {
      contratsTravailReglementsInterieurs: [DocumentSchema],
      declarationsCNSS: [DocumentSchema],
      documentsRespectNormesOIT: [DocumentSchema],
      chartesDroitsHommeEntreprise: [DocumentSchema],
    },
    FormationDeveloppement: {
      plansFormationAnnuels: [DocumentSchema],
      rapportsParticipationFormations: [DocumentSchema],
      attestationsFormation: [DocumentSchema],
      certificationsCompetencesEmployees: [DocumentSchema],
    },
    EngagementCommunautaire: {
      rapportsActionsRSE: [DocumentSchema],
      documentsProjetsSociauxEnvironnementaux: [DocumentSchema],
      rapportsImpactSocial: [DocumentSchema],
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("SocialDocuments", SocialDocumentsSchema);
