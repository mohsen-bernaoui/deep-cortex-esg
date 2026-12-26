export type VerificationDocument = {
    UploadedBy: string;
    CompanyId: string;
    ResourceUrl: string;
    Title: string;
    Category:
    | "Documents Juridiques & Administratifs"
    | "Documents Fiscaux & Comptables"
    | "Documents Sociaux & RH"
    | "Documents Bancaires & Financiers"
    | "Certifications & Conformité";
    DocumentDescription?: string;
    Comments?: string;
    Type: "Word" | "PDF";
    Size: number;
    Extension: string;
    Validated: boolean;
    ReviewDate?: string;
    AccessControl: string[];
    Version: number;
    PreviousVersion?: string;
    Active: boolean;
    createdAt: string;
    updatedAt: string;
};