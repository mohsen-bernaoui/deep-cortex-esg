export type Employee = {
    _id: string;
    UserId: string;
    CompanyId: string;
    CompanyEmail?: string;
    Occupation: string;
    LinkedInProfile?: string;
    UserDescription: string;
    DateOfEmployment: Date;
    PromotionRequest?: string;
    RemovedBy?: string;
    JoinApprovedBy?: string;
    PromotionApprovedBy?: string;
    LeaveRequest?: string;
    Active: boolean;
    createdAt: Date;
    updatedAt: Date;
};