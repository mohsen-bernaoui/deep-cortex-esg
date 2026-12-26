export type User = {
    _id: string;
    Email: string;
    UserInformation?: string;
    UserSecurity?: string;
    Company?: string[];
    Superadmin?: string;
    LastLogin?: Date;
    Active: boolean;
    Role: "pending" | "employee" | "owner" | "superadmin";
    createdAt: Date;
    updatedAt: Date;
};