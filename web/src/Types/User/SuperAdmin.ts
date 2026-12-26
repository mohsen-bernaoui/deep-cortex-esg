export interface Permission {
    delete: boolean;
    archive: boolean;
    promote?: boolean;
    demote?: boolean;
    verify?: boolean;
}

export interface Superadmin {
    _id: string;
    UserId: string;
    Users: Permission;
    Companies: Permission;
    Documents: Permission;
    Employees: Permission;
    Owners: Permission;
    Superadmins: {
        delete: boolean;
        archive: boolean;
    };
    createdAt?: string;
    updatedAt?: string;
}

// For create/update operations
export interface SuperadminFormData {
    UserId: string;
    permissions: {
        Users?: Partial<Permission>;
        Companies?: Partial<Permission>;
        Documents?: Partial<Permission>;
        Employees?: Partial<Permission>;
        Owners?: Partial<Permission>;
        Superadmins?: {
            delete?: boolean;
            archive?: boolean;
        };
    };
}