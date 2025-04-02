import { Leaf, Users, Building } from "lucide-react";
import type { ReactNode } from "react";

export const categoryDescriptions = {
  environment:
    "Documents relatifs à l'impact environnemental de votre entreprise, incluant la consommation d'énergie, d'eau et la gestion des déchets.",
  social:
    "Documents relatifs aux pratiques sociales de votre entreprise, incluant les conditions de travail, la diversité et l'égalité des chances.",
  governance:
    "Documents relatifs à la gouvernance de votre entreprise, incluant l'éthique des affaires, la transparence et la conformité réglementaire.",
};

export const subcategoryDescriptions = {
  // Environment
  consommationEnergetique:
    "Documents démontrant votre consommation d'énergie et les mesures d'efficacité énergétique mises en place.",
  mixEnergetique:
    "Documents relatifs à l'utilisation d'énergies renouvelables dans votre entreprise.",
  eauEffluents:
    "Documents concernant la consommation d'eau et la gestion des eaux usées.",
  emissionsGES:
    "Documents relatifs aux émissions de CO2 et autres gaz à effet de serre.",
  effluentsDechetsMatieres:
    "Documents concernant la gestion des déchets et l'utilisation des matières premières.",
  biodiversite:
    "Documents relatifs à l'impact de votre entreprise sur la biodiversité locale.",
  intensiteEnergetique:
    "Documents relatifs à l'intensité énergétique de vos opérations et processus.",

  // Social
  remunerationEgalite:
    "Documents démontrant l'équité salariale et l'égalité des chances au sein de votre entreprise.",
  emploiDiversite:
    "Documents relatifs à la structure de l'emploi et à la diversité au sein de votre entreprise.",
  lutteDiscrimination:
    "Documents relatifs aux politiques et pratiques anti-discrimination.",
  santeSecuriteTravail:
    "Documents relatifs à la santé et à la sécurité des employés sur le lieu de travail.",
  droitsHommeTravail:
    "Documents relatifs au respect des droits de l'homme et des conditions de travail décentes.",
  formationDeveloppement:
    "Documents relatifs à la formation et au développement professionnel des employés.",
  engagementCommunautaire:
    "Documents relatifs à l'engagement de votre entreprise envers la communauté locale.",
  diversiteEgaliteDesChances:
    "Documents relatifs aux politiques et pratiques pour promouvoir la diversité et l'égalité des chances.",
  politiqueGeneralSST:
    "Documents relatifs à la politique générale de santé et sécurité au travail.",

  // Governance
  diversiteIndependanceCA:
    "Documents relatifs à la composition et au fonctionnement du conseil d'administration.",
  remunerationDirigeants:
    "Documents relatifs à la rémunération des dirigeants et aux systèmes d'incitation.",
  accordsNegociations:
    "Documents relatifs aux accords collectifs et aux négociations avec les représentants du personnel.",
  evaluationFournisseurs:
    "Documents relatifs à l'évaluation et à la sélection des fournisseurs selon des critères ESG.",
  ethiqueLutteCorruption:
    "Documents relatifs aux politiques et pratiques éthiques et anti-corruption.",
  protectionDonnees:
    "Documents relatifs à la protection des données personnelles et à la cybersécurité.",
  achatsResponsables:
    "Documents relatifs aux politiques d'achats responsables et à la sélection des fournisseurs.",
  reportingESG:
    "Documents relatifs au reporting et à la communication sur les performances ESG.",
  diversiteDirigeants:
    "Documents relatifs à la diversité au sein de l'équipe dirigeante.",
  independanceCA:
    "Documents relatifs à l'indépendance du conseil d'administration.",
  princeEgalite:
    "Documents relatifs aux principes d'égalité dans la gouvernance.",
  implicationPartiesPrenantes:
    "Documents relatifs à l'implication des parties prenantes dans la gouvernance.",
};

export interface ESGCategory {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  subcategories: ESGSubcategory[];
}

export interface ESGSubcategory {
  id: string;
  title: string;
  description: string;
  fields: ESGField[];
}

export interface ESGField {
  id: string;
  title: string;
  description?: string;
}

export const getSubCategoryFields = (
  category: string,
  subCategory: string
): ESGField[] => {
  switch (category) {
    case "Environnement":
      switch (subCategory) {
        case "ConsommationEnergetique":
          return [
            {
              id: "facturesElectriciteGazCarburant",
              title: "Factures d'électricité, gaz et carburant",
            },
            {
              id: "relevesConsommationEnergetique",
              title: "Relevés de consommation énergétique",
            },
            {
              id: "certificatsAuditEnergetique",
              title: "Certificats d'audit énergétique",
            },
          ];
        case "IntensiteEnergetique":
          return [
            {
              id: "rapportsIntensiteEnergetique",
              title: "Rapports d'intensité énergétique",
            },
            { id: "bilansEnergetiques", title: "Bilans énergétiques" },
            {
              id: "donneesProductionEnergetique",
              title: "Données de production énergétique",
            },
          ];
        case "MixEnergetique":
          return [
            {
              id: "contratsFacturesAchatEnergieRenouvelable",
              title: "Contrats et factures d'achat d'énergie renouvelable",
            },
            {
              id: "certificatsProductionEnergieSolaireEolienne",
              title: "Certificats de production d'énergie solaire/éolienne",
            },
            {
              id: "rapportsProportionEnergiesRenouvelables",
              title: "Rapports sur la proportion d'énergies renouvelables",
            },
          ];
        case "EauEffluents":
          return [
            { id: "facturesEauSONEDE", title: "Factures d'eau (SONEDE)" },
            {
              id: "rapportsConsommationUtilisationEau",
              title: "Rapports de consommation et d'utilisation d'eau",
            },
            {
              id: "documentsTraitementEauxUsees",
              title: "Documents de traitement des eaux usées",
            },
            {
              id: "conformiteRejetsLiquides",
              title: "Conformité des rejets liquides",
            },
          ];
        case "EmissionsGES":
          return [
            {
              id: "facturesConsommationEnergetique",
              title: "Factures de consommation énergétique",
            },
            {
              id: "rapportsEmissionsCO2",
              title: "Rapports d'émissions de CO2",
            },
            {
              id: "attestationsConformiteEnvironnementale",
              title: "Attestations de conformité environnementale",
            },
            {
              id: "certificatsCompensationCarbone",
              title: "Certificats de compensation carbone",
            },
          ];
        case "EffluentsDechetsMatieres":
          return [
            {
              id: "contratsGestionDechets",
              title: "Contrats de gestion des déchets",
            },
            {
              id: "registreDechetsIndustriels",
              title: "Registre des déchets industriels",
            },
            {
              id: "rapportsConsommationMatieres",
              title: "Rapports de consommation de matières",
            },
            {
              id: "politiqueRecyclageEntreprise",
              title: "Politique de recyclage de l'entreprise",
            },
          ];
        case "Biodiversite":
          return [
            {
              id: "etudesImpactEnvironnemental",
              title: "Études d'impact environnemental",
            },
            {
              id: "certificationsEngagementsEnvironnementaux",
              title: "Certifications et engagements environnementaux",
            },
            {
              id: "documentsProtectionFauneFlore",
              title: "Documents de protection de la faune et de la flore",
            },
          ];
        default:
          return [];
      }
    case "Social":
      switch (subCategory) {
        case "RemunerationEgalite":
          return [
            {
              id: "bulletinsPaieGrillesSalariales",
              title: "Bulletins de paie et grilles salariales",
            },
            {
              id: "rapportsStructureSalaires",
              title: "Rapports sur la structure des salaires",
            },
            {
              id: "statistiquesRepartitionHommesFemmes",
              title: "Statistiques de répartition hommes/femmes",
            },
            {
              id: "politiqueEgaliteSalariale",
              title: "Politique d'égalité salariale",
            },
          ];
        case "EmploiDiversite":
          return [
            { id: "registrePersonnel", title: "Registre du personnel" },
            {
              id: "contratsTravailFichesPoste",
              title: "Contrats de travail et fiches de poste",
            },
            {
              id: "rapportsRHEvolutionEffectifs",
              title: "Rapports RH sur l'évolution des effectifs",
            },
            {
              id: "programmesDiversiteInclusion",
              title: "Programmes de diversité et d'inclusion",
            },
          ];
        case "DiversiteEgaliteDesChances":
          return [
            {
              id: "chartesDiversiteInclusion",
              title: "Chartes de diversité et d'inclusion",
            },
            {
              id: "rapportsEgaliteChances",
              title: "Rapports sur l'égalité des chances",
            },
            {
              id: "certificationsDiversiteInclusion",
              title: "Certifications de diversité et d'inclusion",
            },
          ];
        case "LutteDiscrimination":
          return [
            { id: "codeConduiteInterne", title: "Code de conduite interne" },
            {
              id: "rapportsPlaintesDiscrimination",
              title: "Rapports de plaintes de discrimination",
            },
            {
              id: "politiquesInclusionDiversite",
              title: "Politiques d'inclusion et de diversité",
            },
            {
              id: "proceduresSignalementHarcelement",
              title: "Procédures de signalement de harcèlement",
            },
          ];
        case "SanteSecuriteTravail":
          return [
            {
              id: "registreAccidentsTravail",
              title: "Registre des accidents du travail",
            },
            {
              id: "proceduresSST",
              title: "Procédures de santé et sécurité au travail",
            },
            { id: "rapportsCNAM", title: "Rapports CNAM" },
            {
              id: "certificationsSecuriteISO",
              title: "Certifications de sécurité ISO",
            },
          ];
        case "PolitiqueGeneralSST":
          return [
            {
              id: "politiqueEliminationTravailForceEnfants",
              title: "Politique d'élimination du travail forcé et des enfants",
            },
            {
              id: "communicationPolitiqueFournisseursClients",
              title:
                "Communication de la politique aux fournisseurs et clients",
            },
          ];
        case "DroitsHommeTravail":
          return [
            {
              id: "contratsTravailReglementsInterieurs",
              title: "Contrats de travail et règlements intérieurs",
            },
            { id: "declarationsCNSS", title: "Déclarations CNSS" },
            {
              id: "documentsRespectNormesOIT",
              title: "Documents de respect des normes OIT",
            },
            {
              id: "chartesDroitsHommeEntreprise",
              title: "Chartes des droits de l'homme de l'entreprise",
            },
          ];
        case "FormationDeveloppement":
          return [
            {
              id: "plansFormationAnnuels",
              title: "Plans de formation annuels",
            },
            {
              id: "rapportsParticipationFormations",
              title: "Rapports de participation aux formations",
            },
            { id: "attestationsFormation", title: "Attestations de formation" },
            {
              id: "certificationsCompetencesEmployees",
              title: "Certifications de compétences des employés",
            },
          ];
        case "EngagementCommunautaire":
          return [
            { id: "rapportsActionsRSE", title: "Rapports d'actions RSE" },
            {
              id: "documentsProjetsSociauxEnvironnementaux",
              title: "Documents de projets sociaux et environnementaux",
            },
            { id: "rapportsImpactSocial", title: "Rapports d'impact social" },
          ];
        default:
          return [];
      }
    case "Gouvernance":
      switch (subCategory) {
        case "DiversiteDirigeants":
          return [
            {
              id: "documentsDiversiteCA",
              title: "Documents de diversité du CA",
            },
            { id: "rapportsDiversite", title: "Rapports de diversité" },
            { id: "plansDiversite", title: "Plans de diversité" },
          ];
        case "IndependanceCA":
          return [
            { id: "statutsEntreprise", title: "Statuts de l'entreprise" },
            {
              id: "comptesRendusReunionsCA",
              title: "Comptes-rendus des réunions du CA",
            },
            {
              id: "documentsDiversiteCA",
              title: "Documents de diversité du CA",
            },
          ];
        case "RemunerationDirigeants":
          return [
            {
              id: "grillesRemunerationBonus",
              title: "Grilles de rémunération et bonus",
            },
            {
              id: "rapportsAnnuelsRemuneration",
              title: "Rapports annuels de rémunération",
            },
            {
              id: "politiqueTransparenceSalariale",
              title: "Politique de transparence salariale",
            },
          ];
        case "AccordsNegociations":
          return [
            { id: "conventionsCollectives", title: "Conventions collectives" },
            {
              id: "accordsConditionsTravail",
              title: "Accords sur les conditions de travail",
            },
            {
              id: "rapportsDialogueSocial",
              title: "Rapports de dialogue social",
            },
          ];
        case "EvaluationFournisseurs":
          return [
            {
              id: "contratsAppelsOffresFournisseurs",
              title: "Contrats et appels d'offres fournisseurs",
            },
            { id: "auditsFournisseurs", title: "Audits des fournisseurs" },
            {
              id: "evaluationResponsabiliteFournisseurs",
              title: "Évaluation de la responsabilité des fournisseurs",
            },
          ];
        case "EthiqueLutteCorruption":
          return [
            {
              id: "codeEthiqueConduite",
              title: "Code d'éthique et de conduite",
            },
            {
              id: "declarationsConformiteLoiCorruption",
              title: "Déclarations de conformité à la loi anti-corruption",
            },
            {
              id: "proceduresGestionConflitsInterets",
              title: "Procédures de gestion des conflits d'intérêts",
            },
            {
              id: "rapportsAuditsAntiCorruption",
              title: "Rapports d'audits anti-corruption",
            },
          ];
        case "ProtectionDonnees":
          return [
            {
              id: "politiqueConfidentialite",
              title: "Politique de confidentialité",
            },
            {
              id: "attestationsConformiteRGPD",
              title: "Attestations de conformité RGPD",
            },
            {
              id: "registreIncidentsCybersecurite",
              title: "Registre des incidents de cybersécurité",
            },
            {
              id: "plansReponseCybersecurite",
              title: "Plans de réponse en cybersécurité",
            },
          ];
        case "PrinceEgalite":
          return [
            {
              id: "EvaluationConformuteReglementaire",
              title: "Évaluation de conformité réglementaire",
            },
          ];
        case "ImplicationPartiesPrenantes":
          return [
            { id: "chartesEngagements", title: "Chartes d'engagements" },
            {
              id: "rapportsImplicationPartiesPrenantes",
              title: "Rapports d'implication des parties prenantes",
            },
          ];
        case "AchatsResponsables":
          return [
            { id: "politiquesAchats", title: "Politiques d'achats" },
            {
              id: "engagementsMateriauxDurables",
              title: "Engagements pour des matériaux durables",
            },
            {
              id: "auditsApprovisionnementDurable",
              title: "Audits d'approvisionnement durable",
            },
          ];
        case "ReportingESG":
          return [{ id: "rapportsRSEDD", title: "Rapports RSE/DD" }];
        default:
          return [];
      }
    default:
      return [];
  }
};

export const getSubCategories = (category: string): string[] => {
  switch (category) {
    case "Environnement":
      return [
        "ConsommationEnergetique",
        "IntensiteEnergetique",
        "MixEnergetique",
        "EauEffluents",
        "EmissionsGES",
        "EffluentsDechetsMatieres",
        "Biodiversite",
      ];
    case "Social":
      return [
        "RemunerationEgalite",
        "EmploiDiversite",
        "DiversiteEgaliteDesChances",
        "LutteDiscrimination",
        "SanteSecuriteTravail",
        "PolitiqueGeneralSST",
        "DroitsHommeTravail",
        "FormationDeveloppement",
        "EngagementCommunautaire",
      ];
    case "Gouvernance":
      return [
        "DiversiteDirigeants",
        "IndependanceCA",
        "RemunerationDirigeants",
        "AccordsNegociations",
        "EvaluationFournisseurs",
        "EthiqueLutteCorruption",
        "ProtectionDonnees",
        "PrinceEgalite",
        "ImplicationPartiesPrenantes",
        "AchatsResponsables",
        "ReportingESG",
      ];
    default:
      return [];
  }
};

export const esgCategoriesConfig = {
  environment: {
    id: "environment",
    title: "Environment",
    description: categoryDescriptions.environment,
    icon: <Leaf className="h-5 w-5 text-emerald-500" />,
    subcategories: [],
  },
  social: {
    id: "social",
    title: "Social",
    description: categoryDescriptions.social,
    icon: <Users className="h-5 w-5 text-blue-500" />,
    subcategories: [],
  },
  governance: {
    id: "governance",
    title: "Governance",
    description: categoryDescriptions.governance,
    icon: <Building className="h-5 w-5 text-purple-500" />,
    subcategories: [],
  },
};
