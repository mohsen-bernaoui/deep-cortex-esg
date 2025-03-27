const mongoose = require("mongoose");
const DocumentSchema = require("./Document Schema");
const EnviromentDocumentsSchema = new mongoose.Schema(
  {
    CompanyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    ConsommationEnergetique: {
      facturesElectriciteGazCarburant: [DocumentSchema],
      relevesConsommationEnergetique: [DocumentSchema],
      certificatsAuditEnergetique: [DocumentSchema],
    },
    IntensiteEnergetique: {
      rapportsIntensiteEnergetique: [DocumentSchema],
      bilansEnergetiques: [DocumentSchema],
      donneesProductionEnergetique: [DocumentSchema],
    },
    MixEnergetique: {
      contratsFacturesAchatEnergieRenouvelable: [DocumentSchema],
      certificatsProductionEnergieSolaireEolienne: [DocumentSchema],
      rapportsProportionEnergiesRenouvelables: [DocumentSchema],
    },
    EauEffluents: {
      facturesEauSONEDE: [DocumentSchema],
      rapportsConsommationUtilisationEau: [DocumentSchema],
      documentsTraitementEauxUsees: [DocumentSchema],
      conformiteRejetsLiquides: [DocumentSchema],
    },
    EmissionsGES: {
      facturesConsommationEnergetique: [DocumentSchema],
      rapportsEmissionsCO2: [DocumentSchema],
      attestationsConformiteEnvironnementale: [DocumentSchema],
      certificatsCompensationCarbone: [DocumentSchema],
    },
    EffluentsDechetsMatieres: {
      contratsGestionDechets: [DocumentSchema],
      registreDechetsIndustriels: [DocumentSchema],
      rapportsConsommationMatieres: [DocumentSchema],
      politiqueRecyclageEntreprise: [DocumentSchema],
    },
    Biodiversite: {
      etudesImpactEnvironnemental: [DocumentSchema],
      certificationsEngagementsEnvironnementaux: [DocumentSchema],
      documentsProtectionFauneFlore: [DocumentSchema],
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model(
  "EnviromentDocuments",
  EnviromentDocumentsSchema
);
