"use client"

import { useState, useMemo } from "react"
import { PermissionGuard } from "@/components/permission-guard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Plus, Eye, Search, X } from "lucide-react"
import { AddApplicantModal } from "@/components/add-applicant-modal"
import { StatusChangeModal } from "@/components/status-change-modal"
import { ApplicantDetailsModal } from "@/components/applicant-details-modal"
import { AdvancedApplicantFilters, type ApplicantFilters } from "@/components/advanced-applicant-filters"
import { mockJobs } from "@/lib/mock-data"
import type { Applicant, Job } from "@/lib/types"

const STATUS_COLORS: Record<string, string> = {
  applied: "bg-slate-100 text-slate-700",
  cv_review: "bg-blue-100 text-blue-700",
  interview: "bg-purple-100 text-purple-700",
  passport_submitted: "bg-indigo-100 text-indigo-700",
  police_report: "bg-cyan-100 text-cyan-700",
  work_permit: "bg-teal-100 text-teal-700",
  visa: "bg-emerald-100 text-emerald-700",
  labour_permit: "bg-green-100 text-green-700",
  medical_exam: "bg-amber-100 text-amber-700",
  air_ticket: "bg-orange-100 text-orange-700",
  deployed: "bg-emerald-100 text-emerald-700",
}

const STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  cv_review: "CV/Document Review",
  interview: "Interview",
  passport_submitted: "Passport Submitted",
  police_report: "Police Report",
  work_permit: "Work Permit",
  visa: "Visa",
  labour_permit: "Labour Permit",
  medical_exam: "Medical Examination",
  air_ticket: "Air Ticket",
  deployed: "Candidate Deployed",
}

export default function ApplicantsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [advancedFilters, setAdvancedFilters] = useState<ApplicantFilters>({
    status: [],
    gender: "Any",
    educationalLevel: "",
    skills: [],
  })
  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: 1,
      jobId: 1,
      fullName: "John Smith",
      email: "john@email.com",
      contactNumber: "+977-9841234567",
      gender: "Male",
      address: "Kathmandu, Nepal",
      passportNumber: "AB123456",
      passportIssueDate: "2020-01-15",
      passportExpireDate: "2030-01-15",
      educationalLevel: "Bachelor",
      workExperience: [],
      skills: ["Construction", "Leadership"],
      training: [],
      status: "cv_review",
      appliedDate: "2024-10-15",
    },
    {
      id: 2,
      jobId: 1,
      fullName: "Ramesh Kumar",
      email: "ramesh@email.com",
      contactNumber: "+977-9842345678",
      gender: "Male",
      address: "Pokhara, Nepal",
      passportNumber: "CD789012",
      passportIssueDate: "2019-05-20",
      passportExpireDate: "2029-05-20",
      educationalLevel: "High School",
      workExperience: [],
      skills: ["Welding", "Safety"],
      training: [],
      status: "interview",
      appliedDate: "2024-10-14",
    },
    {
      id: 3,
      jobId: 2,
      fullName: "Priya Sharma",
      email: "priya@email.com",
      contactNumber: "+977-9843456789",
      gender: "Female",
      address: "Lalitpur, Nepal",
      passportNumber: "EF345678",
      passportIssueDate: "2021-03-10",
      passportExpireDate: "2031-03-10",
      educationalLevel: "Bachelor",
      workExperience: [],
      skills: ["Nursing", "Patient Care"],
      training: [],
      status: "medical_exam",
      appliedDate: "2024-10-12",
    },
  ])

  const filteredApplicants = useMemo(() => {
    let result = applicants

    // Apply search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (applicant) =>
          applicant.fullName.toLowerCase().includes(query) ||
          applicant.email.toLowerCase().includes(query) ||
          applicant.contactNumber.includes(query),
      )
    }

    // Apply advanced filters
    if (advancedFilters.status.length > 0) {
      result = result.filter((applicant) => advancedFilters.status.includes(applicant.status))
    }

    if (advancedFilters.gender !== "Any") {
      result = result.filter((applicant) => applicant.gender === advancedFilters.gender)
    }

    if (advancedFilters.educationalLevel) {
      result = result.filter((applicant) => applicant.educationalLevel === advancedFilters.educationalLevel)
    }

    if (advancedFilters.skills.length > 0) {
      result = result.filter((applicant) => advancedFilters.skills.some((skill) => applicant.skills.includes(skill)))
    }

    return result
  }, [applicants, searchQuery, advancedFilters])

  const handleAddApplicant = (newApplicant: Omit<Applicant, "id" | "appliedDate">) => {
    const applicant: Applicant = {
      ...newApplicant,
      id: Math.max(...applicants.map((a) => a.id), 0) + 1,
      appliedDate: new Date().toISOString().split("T")[0],
    }
    setApplicants([...applicants, applicant])
    setIsAddModalOpen(false)
  }

  const handleStatusChange = (applicantId: number, newStatus: string) => {
    setApplicants(applicants.map((app) => (app.id === applicantId ? { ...app, status: newStatus as any } : app)))
    setIsStatusModalOpen(false)
  }

  const getJobById = (jobId: number): Job | undefined => {
    return mockJobs.find((job) => job.id === jobId)
  }

  const handleViewApplicant = (applicant: Applicant) => {
    setSelectedApplicant(applicant)
    const job = getJobById(applicant.jobId)
    setSelectedJob(job || null)
    setIsDetailsModalOpen(true)
  }

  const handleOpenStatusChange = (applicant: Applicant) => {
    setSelectedApplicant(applicant)
    setIsStatusModalOpen(true)
  }

  return (
    <PermissionGuard resource="applicants" action="view">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Applicants</h1>
            <p className="text-muted-foreground mt-2">Manage job applicants and track their progress</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Add Applicant
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle>All Applicants</CardTitle>
              <div className="w-full sm:w-64 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <AdvancedApplicantFilters
              isOpen={isFiltersOpen}
              onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
              onFilterChange={setAdvancedFilters}
            />

            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[150px]">Name</TableHead>
                    <TableHead className="min-w-[120px]">Position</TableHead>
                    <TableHead className="min-w-[100px]">Status</TableHead>
                    <TableHead className="min-w-[150px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApplicants.length > 0 ? (
                    filteredApplicants.map((applicant) => {
                      const job = getJobById(applicant.jobId)
                      return (
                        <TableRow key={applicant.id}>
                          <TableCell className="font-medium">{applicant.fullName}</TableCell>
                          <TableCell className="text-sm font-semibold text-primary">{job?.position || "N/A"}</TableCell>
                          <TableCell>
                            <Badge className={STATUS_COLORS[applicant.status]} variant="outline">
                              {STATUS_LABELS[applicant.status]}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleOpenStatusChange(applicant)}
                                className="gap-2"
                              >
                                Change Status
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewApplicant(applicant)}
                                className="gap-2"
                              >
                                <Eye className="w-4 h-4" />
                                View
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        No applicants found matching your filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
            {filteredApplicants.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {filteredApplicants.length} of {applicants.length} applicants
              </div>
            )}
          </CardContent>
        </Card>

        <AddApplicantModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddApplicant}
        />

        <ApplicantDetailsModal
          applicant={selectedApplicant}
          job={selectedJob}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          onStatusChange={handleOpenStatusChange}
        />

        <StatusChangeModal
          isOpen={isStatusModalOpen}
          onClose={() => setIsStatusModalOpen(false)}
          applicant={selectedApplicant}
          onStatusChange={handleStatusChange}
        />
      </div>
    </PermissionGuard>
  )
}
