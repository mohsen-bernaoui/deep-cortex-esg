import { EsgSubDocument } from "./Esg Sub Document";

export type SocialDocuments = {
    CompanyId: string;
    RemunerationEgalite: {
        bulletinsPaieGrillesSalariales: EsgSubDocument[];
        rapportsStructureSalaires: EsgSubDocument[];
        statistiquesRepartitionHommesFemmes: EsgSubDocument[];
        politiqueEgaliteSalariale: EsgSubDocument[];
    };
    EmploiDiversite: {
        registrePersonnel: EsgSubDocument[];
        contratsTravailFichesPoste: EsgSubDocument[];
        rapportsRHEvolutionEffectifs: EsgSubDocument[];
        programmesDiversiteInclusion: EsgSubDocument[];
    };
    DiversiteEgaliteDesChances: {
        chartesDiversiteInclusion: EsgSubDocument[];
        rapportsEgaliteChances: EsgSubDocument[];
        certificationsDiversiteInclusion: EsgSubDocument[];
    };
    LutteDiscrimination: {
        codeConduiteInterne: EsgSubDocument[];
        rapportsPlaintesDiscrimination: EsgSubDocument[];
        politiquesInclusionDiversite: EsgSubDocument[];
        proceduresSignalementHarcelement: EsgSubDocument[];
    };
    SanteSecuriteTravail: {
        registreAccidentsTravail: EsgSubDocument[];
        proceduresSST: EsgSubDocument[];
        rapportsCNAM: EsgSubDocument[];
        certificationsSecuriteISO: EsgSubDocument[];
    };
    PolitiqueGeneralSST: {
        politiqueEliminationTravailForceEnfants: EsgSubDocument[];
        communicationPolitiqueFournisseursClients: EsgSubDocument[];
    };
    DroitsHommeTravail: {
        contratsTravailReglementsInterieurs: EsgSubDocument[];
        declarationsCNSS: EsgSubDocument[];
        documentsRespectNormesOIT: EsgSubDocument[];
        chartesDroitsHommeEntreprise: EsgSubDocument[];
    };
    FormationDeveloppement: {
        plansFormationAnnuels: EsgSubDocument[];
        rapportsParticipationFormations: EsgSubDocument[];
        attestationsFormation: EsgSubDocument[];
        certificationsCompetencesEmployees: EsgSubDocument[];
    };
    EngagementCommunautaire: {
        rapportsActionsRSE: EsgSubDocument[];
        documentsProjetsSociauxEnvironnementaux: EsgSubDocument[];
        rapportsImpactSocial: EsgSubDocument[];
    };
    createdAt: string;
    updatedAt: string;
};