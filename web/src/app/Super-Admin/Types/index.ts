export interface Company {
    _id: string
    name: string
    founder: string
    foundationDate: string
    type: string
    verified: boolean
    sector: string
    address: string
    phoneNumber: string
    website: string
    logo?: string
    documents: { name: string }[]
}

export interface UserType {
    _id: string
    firstname: string
    lastname: string
    email: string
    role: string
    company: string | null
    companyId?: string
    active: boolean
    occupation?: string
}

export interface Notification {
    message: string
    time: string
}

export interface Document {
    company: string
    date: string
    type: string
    owner?: string
    validatedBy?: string
    rejectedBy?: string
}

export interface Activity {
    user: string
    action: string
    date: string
    ip?: string
}

export interface Stats {
    totalUsers: number
    totalCompanies: number
    avgEmployeesPerCompany: number
    verifiedCompanies: number
    unverifiedCompanies: number
}

