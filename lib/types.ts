// Type definitions for the authentication and RBAC system

export type Permission = {
  id: string
  name: string
  description: string
  resource: string // e.g., 'jobs', 'agents', 'applicants', 'reports', 'analytics', 'settings'
  action: "view" | "create" | "edit" | "delete"
}

export type Role = {
  id: string
  name: string
  description: string
  isSystemRole: boolean // true for predefined roles like 'admin', 'manager', 'agent'
}

export type UserPermission = {
  userId: string
  permissionId: string
  granted: boolean
}

export type User = {
  id: string
  email: string
  name: string
  firstName?: string
  lastName?: string
  phoneNumber?: string
  country?: string
  roleId: string
  agencyId: string
  createdAt: string
  lastLogin?: string
}

export type Agency = {
  id: string
  name: string
  createdAt: string
}

export type JobStatus = "active" | "closed" | "draft" | "reopened"

export type WorkExperience = {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

export type Training = {
  id: string
  name: string
  institution: string
  date: string
  certificate: string
}

export type Applicant = {
  id: number
  jobId: number
  fullName: string
  email: string
  contactNumber: string
  gender: string
  address: string
  passportNumber: string
  passportIssueDate: string
  passportExpireDate: string
  passportImage?: string
  educationalLevel: string
  workExperience: WorkExperience[]
  skills: string[]
  training: Training[]
  profileImage?: string
  cv?: string
  status:
    | "applied"
    | "cv_review"
    | "interview"
    | "passport_submitted"
    | "police_report"
    | "work_permit"
    | "visa"
    | "labour_permit"
    | "medical_exam"
    | "air_ticket"
    | "deployed"
  appliedDate: string
  resume?: string
  experience?: string
  phone?: string
}

export type Job = {
  id: number
  position: string
  country: string
  hiringCompany: string
  genderRequirement: string
  salaryLocal: string
  salaryNepali: string
  overtimePolicy: string
  workingHours: string
  annualLeave: string
  foodAccommodation: string
  contractPeriod: string
  interviewDates: string[]
  status: JobStatus
  applicants: number
  maxApplications: number
  workersNeeded: number
  posted: string
  deadline: string
  description: string
  requirements: string
  canReopen: boolean
}

export type Agent = {
  id: string
  name: string
  email: string
  phone: string
  location: string
  joiningDate: string
  userType: "permanent" | "temporary"
  verificationStatus: "verified" | "pending" | "rejected"
  dateOfBirth: string
  permanentAddress: string
  temporaryAddress: string
  emergencyContactName: string
  emergencyContactNumber: string
  phoneVerified: boolean
  citizenshipNumber: string
  citizenshipIssueDate: string
  placements: number
  status: "active" | "inactive"
  createdAt: string
}

export type AuthContextType = {
  user: User | null
  agency: Agency | null
  permissions: Permission[]
  userPermissions: UserPermission[]
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (
    email: string,
    password: string,
    name: string,
    agencyName: string,
  ) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  hasPermission: (resource: string, action: Permission["action"]) => boolean
  isAdmin: () => boolean
}
