import { EsgSubDocument } from "./Esg Sub Document";

export type EnvironmentDocuments = {
    CompanyId: string;
    ConsommationEnergetique: {
        facturesElectriciteGazCarburant: EsgSubDocument[];
        relevesConsommationEnergetique: EsgSubDocument[];
        certificatsAuditEnergetique: EsgSubDocument[];
    };
    IntensiteEnergetique: {
        rapportsIntensiteEnergetique: EsgSubDocument[];
        bilansEnergetiques: EsgSubDocument[];
        donneesProductionEnergetique: EsgSubDocument[];
    };
    MixEnergetique: {
        contratsFacturesAchatEnergieRenouvelable: EsgSubDocument[];
        certificatsProductionEnergieSolaireEolienne: EsgSubDocument[];
        rapportsProportionEnergiesRenouvelables: EsgSubDocument[];
    };
    EauEffluents: {
        facturesEauSONEDE: EsgSubDocument[];
        rapportsConsommationUtilisationEau: EsgSubDocument[];
        documentsTraitementEauxUsees: EsgSubDocument[];
        conformiteRejetsLiquides: EsgSubDocument[];
    };
    EmissionsGES: {
        facturesConsommationEnergetique: EsgSubDocument[];
        rapportsEmissionsCO2: EsgSubDocument[];
        attestationsConformiteEnvironnementale: EsgSubDocument[];
        certificatsCompensationCarbone: EsgSubDocument[];
    };
    EffluentsDechetsMatieres: {
        contratsGestionDechets: EsgSubDocument[];
        registreDechetsIndustriels: EsgSubDocument[];
        rapportsConsommationMatieres: EsgSubDocument[];
        politiqueRecyclageEntreprise: EsgSubDocument[];
    };
    Biodiversite: {
        etudesImpactEnvironnemental: EsgSubDocument[];
        certificationsEngagementsEnvironnementaux: EsgSubDocument[];
        documentsProtectionFauneFlore: EsgSubDocument[];
    };
    createdAt: string;
    updatedAt: string;
};