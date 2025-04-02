import { EsgSubDocument } from "./Esg Sub Document";

export type GovernanceDocuments = {
    CompanyId: string;
    DiversiteDirigeants: {
        documentsDiversiteCA: EsgSubDocument[];
        rapportsDiversite: EsgSubDocument[];
        plansDiversite: EsgSubDocument[];
    };
    IndependanceCA: {
        statutsEntreprise: EsgSubDocument[];
        comptesRendusReunionsCA: EsgSubDocument[];
        documentsDiversiteCA: EsgSubDocument[];
    };
    RemunerationDirigeants: {
        grillesRemunerationBonus: EsgSubDocument[];
        rapportsAnnuelsRemuneration: EsgSubDocument[];
        politiqueTransparenceSalariale: EsgSubDocument[];
    };
    AccordsNegociations: {
        conventionsCollectives: EsgSubDocument[];
        accordsConditionsTravail: EsgSubDocument[];
        rapportsDialogueSocial: EsgSubDocument[];
    };
    EvaluationFournisseurs: {
        contratsAppelsOffresFournisseurs: EsgSubDocument[];
        auditsFournisseurs: EsgSubDocument[];
        evaluationResponsabiliteFournisseurs: EsgSubDocument[];
    };
    EthiqueLutteCorruption: {
        codeEthiqueConduite: EsgSubDocument[];
        declarationsConformiteLoiCorruption: EsgSubDocument[];
        proceduresGestionConflitsInterets: EsgSubDocument[];
        rapportsAuditsAntiCorruption: EsgSubDocument[];
    };
    ProtectionDonnees: {
        politiqueConfidentialite: EsgSubDocument[];
        attestationsConformiteRGPD: EsgSubDocument[];
        registreIncidentsCybersecurite: EsgSubDocument[];
        plansReponseCybersecurite: EsgSubDocument[];
    };
    PrinceEgalite: {
        EvaluationConformuteReglementaire: EsgSubDocument[];
    };
    ImplicationPartiesPrenantes: {
        chartesEngagements: EsgSubDocument[];
        rapportsImplicationPartiesPrenantes: EsgSubDocument[];
    };
    AchatsResponsables: {
        politiquesAchats: EsgSubDocument[];
        engagementsMateriauxDurables: EsgSubDocument[];
        auditsApprovisionnementDurable: EsgSubDocument[];
    };
    ReportingESG: {
        rapportsRSEDD: EsgSubDocument[];
    };
    createdAt: string;
    updatedAt: string;
};
