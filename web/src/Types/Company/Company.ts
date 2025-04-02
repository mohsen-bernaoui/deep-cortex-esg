export type Company = {
    _id: string;
    Owners: string[];
    Employees: string[];
    CompanyInformation?: string;
    OrganizationDocument?: {
        CompanyVerifications?: string;
        EsgDocuments?: string;
    }[];
    Verified: boolean;
    JoinRequest: string[];
    LeaveRequest: string[];
    PromotionRequest: string[];
    Active: boolean;
    createdAt: Date;
    updatedAt: Date;
};