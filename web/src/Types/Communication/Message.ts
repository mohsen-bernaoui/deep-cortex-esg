export type Message = {
    Sender: string;
    Receiver: string;
    Message: string;
    Room: {
        CompanyId: string;
        Users: string[];
    };
    IsRead: boolean;
    createdAt: string;
    updatedAt: string;
};