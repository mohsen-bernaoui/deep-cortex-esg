export interface Address {
  Country: string
  State: string
  City: string
  ZipCode: string
  Street: string
}

export interface UserInformation {
  _id: string
  UserId: string
  Firstname: string
  Lastname: string
  Dateofbirth: string
  PhoneNumber: string
  Gender: "Male" | "Female"
  Active: boolean
  IsAffiliated: boolean
  Address: Address
  createdAt: string
  updatedAt: string
  __v: number
}

export interface User {
  _id: string
  Email: string
  UserInformation?: string
  Company: string[]
  Active: boolean
  Role: "superadmin" | "owner" | "employee" | "pending"
  createdAt: string
  updatedAt: string
  LastLogin?: string
  __v: number
}

export interface UserWithInfo {
  User: User
  UserInformation: UserInformation | null
}

export interface UsersResponse {
  success: boolean
  data: UserWithInfo[]
  totalPages: number
  currentPage: string
  totalUsers?: number
}
