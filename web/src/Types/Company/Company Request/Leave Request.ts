export type LeaveRequest = {
    _id: string;
    UserId: string;
    CompanyId: string;
    LeaveReason: string;
    LeaveDate: Date;
    LeaveDuration: number;
    FinalLeaveDate?: Date;
    LeaveType: "temporary" | "permanent" | "other";
    Status: "pending" | "approved" | "rejected";
    StatusHistory?: {
        status: "pending" | "approved" | "rejected";
        updatedBy?: string;
        timestamp: Date;
    }[];
    ApprovedBy?: string;
    Comments?: {
        UserId?: string;
        Comment?: string;
        Timestamp?: Date;
    };
    createdAt: Date;
    updatedAt: Date;
};