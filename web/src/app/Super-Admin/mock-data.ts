import type { Stats, Company, UserType, Document, Activity, Notification } from "./Types";

export const mockStats: Stats = {
    totalUsers: 1245,
    totalCompanies: 87,
    avgEmployeesPerCompany: 14,
    verifiedCompanies: 62,
    unverifiedCompanies: 25,
}

export const mockCompanies: Company[] = [
    {
        _id: "1",
        name: "TechSolutions",
        founder: "Jean Dupont",
        foundationDate: "15/03/2018",
        type: "Company",
        verified: true,
        sector: "Technologie",
        address: "123 Rue de Paris, 75001 Paris",
        phoneNumber: "0123456789",
        website: "https://techsolutions.fr",
        logo: "/placeholder.svg?height=40&width=40",
        documents: [{ name: "Statuts.pdf" }, { name: "Kbis.pdf" }],
    },
    {
        _id: "2",
        name: "GreenEarth",
        founder: "Marie Martin",
        foundationDate: "22/09/2019",
        type: "NGO",
        verified: true,
        sector: "Environnement",
        address: "45 Avenue Verte, 69002 Lyon",
        phoneNumber: "0234567890",
        website: "https://greenearth.org",
        logo: "/placeholder.svg?height=40&width=40",
        documents: [{ name: "Statuts.pdf" }],
    },
    {
        _id: "3",
        name: "FutureTech",
        founder: "Pierre Leroy",
        foundationDate: "10/01/2020",
        type: "Startup",
        verified: false,
        sector: "IA",
        address: "78 Boulevard Innovation, 33000 Bordeaux",
        phoneNumber: "0345678901",
        website: "https://futuretech.io",
        logo: "/placeholder.svg?height=40&width=40",
        documents: [{ name: "Statuts.pdf" }, { name: "Business_Plan.pdf" }],
    },
    {
        _id: "4",
        name: "MediCare",
        founder: "Sophie Bernard",
        foundationDate: "05/06/2017",
        type: "Company",
        verified: true,
        sector: "Santé",
        address: "12 Rue Pasteur, 59000 Lille",
        phoneNumber: "0456789012",
        website: "https://medicare.fr",
        logo: "/placeholder.svg?height=40&width=40",
        documents: [{ name: "Statuts.pdf" }],
    },
    {
        _id: "5",
        name: "EduLearn",
        founder: "Thomas Petit",
        foundationDate: "18/11/2021",
        type: "Startup",
        verified: false,
        sector: "Éducation",
        address: "34 Rue du Savoir, 44000 Nantes",
        phoneNumber: "0567890123",
        website: "https://edulearn.com",
        logo: "/placeholder.svg?height=40&width=40",
        documents: [{ name: "Statuts.pdf" }],
    },
]

export const mockUsers: UserType[] = [
    {
        _id: "1",
        firstname: "Jean",
        lastname: "Dupont",
        email: "jean.dupont@example.com",
        role: "owner",
        company: "TechSolutions",
        companyId: "1",
        active: true,
        occupation: "CEO",
    },
    {
        _id: "2",
        firstname: "Marie",
        lastname: "Martin",
        email: "marie.martin@example.com",
        role: "owner",
        company: "GreenEarth",
        companyId: "2",
        active: true,
        occupation: "Directrice",
    },
    {
        _id: "3",
        firstname: "Pierre",
        lastname: "Leroy",
        email: "pierre.leroy@example.com",
        role: "owner",
        company: "FutureTech",
        companyId: "3",
        active: true,
        occupation: "Fondateur",
    },
    {
        _id: "4",
        firstname: "Sophie",
        lastname: "Bernard",
        email: "sophie.bernard@example.com",
        role: "employee",
        company: "MediCare",
        companyId: "4",
        active: true,
        occupation: "Développeuse",
    },
    {
        _id: "5",
        firstname: "Thomas",
        lastname: "Petit",
        email: "thomas.petit@example.com",
        role: "employee",
        company: "EduLearn",
        companyId: "5",
        active: false,
        occupation: "Designer",
    },
    {
        _id: "6",
        firstname: "Lucie",
        lastname: "Moreau",
        email: "lucie.moreau@example.com",
        role: "pending",
        company: null,
        active: true,
        occupation: "Marketing",
    },
    {
        _id: "7",
        firstname: "Admin",
        lastname: "Système",
        email: "admin@example.com",
        role: "superadmin",
        company: null,
        active: true,
        occupation: "Administrateur",
    },
]

export const mockPendingDocuments: Document[] = [
    { company: "FutureTech", date: "15/02/2023", type: "Statuts", owner: "Pierre Leroy" },
    { company: "EduLearn", date: "22/02/2023", type: "Kbis", owner: "Thomas Petit" },
    { company: "DataViz", date: "01/03/2023", type: "Business Plan", owner: "Julie Blanc" },
]

export const mockValidatedDocuments: Document[] = [
    { company: "TechSolutions", date: "10/01/2023", type: "Statuts", validatedBy: "Admin Système" },
    { company: "GreenEarth", date: "05/02/2023", type: "Kbis", validatedBy: "Admin Système" },
]

export const mockRejectedDocuments: Document[] = [
    { company: "CloudServe", date: "20/01/2023", type: "Statuts", rejectedBy: "Admin Système" },
    { company: "MobileTech", date: "12/02/2023", type: "Business Plan", rejectedBy: "Admin Système" },
]

export const mockUserActivities: Activity[] = [
    { user: "Jean Dupont", action: "Connexion", date: "15/03/2023 14:30" },
    { user: "Marie Martin", action: "Mise à jour profil", date: "15/03/2023 13:45" },
    { user: "Admin Système", action: "Validation document", date: "15/03/2023 11:20" },
    { user: "Pierre Leroy", action: "Soumission document", date: "14/03/2023 16:15" },
    { user: "Sophie Bernard", action: "Connexion", date: "14/03/2023 09:30" },
]

export const mockSecurityLogs: Activity[] = [
    { user: "Admin Système", action: "Connexion", ip: "192.168.1.1", date: "15/03/2023 14:30" },
    { user: "Jean Dupont", action: "Tentative de connexion échouée", ip: "192.168.1.2", date: "15/03/2023 13:45" },
    { user: "Admin Système", action: "Modification des permissions", ip: "192.168.1.1", date: "15/03/2023 11:20" },
    { user: "Marie Martin", action: "Connexion", ip: "192.168.1.3", date: "14/03/2023 16:15" },
    { user: "Système", action: "Sauvegarde automatique", ip: "192.168.1.1", date: "14/03/2023 02:00" },
]

export const mockNotifications: Notification[] = [
    { message: "Nouveau document soumis par FutureTech", time: "Il y a 5 minutes" },
    { message: "Nouvel utilisateur inscrit", time: "Il y a 2 heures" },
    { message: "Demande de validation en attente", time: "Il y a 1 jour" },
]

