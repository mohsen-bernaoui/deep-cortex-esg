export type UserInformation = {
    _id: string;
    UserId: string;
    Firstname: string;
    Lastname: string;
    Dateofbirth: Date;
    PhoneNumber: string;
    Address: {
        Country: string;
        State: string;
        City: string;
        ZipCode: string;
        Street: string;
    };
    Gender: "Male" | "Female";
    Active: boolean;
    IsAffiliated: boolean;
    createdAt: Date;
    updatedAt: Date;
};