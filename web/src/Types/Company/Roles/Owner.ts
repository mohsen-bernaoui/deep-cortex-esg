export type Owner = {
    _id?: string;
    UserId?: string;
    CompanyId?: string;
    CompanyEmail?: string;
    Occupation?: string;
    LinkedInProfile?: string;
    UserDescription?: string;
    DateOfEmployment?: Date;
    RemovedBy?: string[];
    OwnerShip?: boolean;
    PromotionApprovedBy?: string;
    Active?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
};
