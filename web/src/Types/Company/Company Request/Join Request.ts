export type JoinRequest = {
    _id: string;
    UserId: string;
    CompanyId: string;
    CompanyEmail?: string;
    Occupation: string;
    LinkedInProfile?: string;
    UserDescription: string;
    Status: "pending" | "approved" | "rejected";
    RejectedBy?: string;
    ApprovedBy?: string;
    createdAt: Date;
    updatedAt: Date;
};