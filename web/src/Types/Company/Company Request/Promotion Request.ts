export type PromotionRequest = {
    _id: string;
    EmployeeId: string;
    CompanyId: string;
    Motivation: string;
    Status: "pending" | "approved" | "rejected";
    RejectedBy?: string;
    PromotedBy?: string;
    createdAt: Date;
    updatedAt: Date;
};
