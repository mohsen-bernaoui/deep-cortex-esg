export type Notification = {
    UserId: string; 
    CompanyId?: string; 
    Message: string;
    Type: "urgent" | "normal";
    Status: "unread" | "read";
    createdAt: string;
    updatedAt: string;
  };
  