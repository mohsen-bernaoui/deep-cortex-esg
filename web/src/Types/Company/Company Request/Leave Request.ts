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
    ApprovedBy?: string;
    Comments?: {
        EmployeeId?: string;
        Comment?: string;
        Timestamp?: Date;
    };
    createdAt: Date;
    updatedAt: Date;
};