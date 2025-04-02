export type CompanyInformation = {
    _id?: string;
    CompanyId?: string;
    CompanyName: string;
    CompanyEmail: string;
    CompanyPhone: number;
    CompanyWebsite: string;
    CompanyAddress: {
        CompanyCountry: string;
        CompanyState: string;
        CompanyCity: string;
        CompanyZipCode: number;
        CompanyStreet: string;
    };
    CompanyType: "NGO" | "Company" | "Startup";
    CompanySectorOfActivity: string[];
    CompanyFounded: Date;
    CompanyFounderName: string[];
    CompanyDescription: string;
    CompanySpecialities?: string[];
    CompanyLogo?: string;
    CompanyLinkedin?: string;
    CompanyTwitter?: string;
    CompanyFacebook?: string;
    CompanyInstagram?: string;
    CompanyYoutube?: string;
    createdAt?: Date;
    updatedAt?: Date;
};