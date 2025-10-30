"use client"

import { useState, useMemo } from "react"
import { PermissionGuard } from "@/components/permission-guard"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Briefcase, Search, MapPin, Users, Calendar, Edit2, Eye, ToggleLeft, ToggleRight } from "lucide-react"
import { mockJobs } from "@/lib/mock-data"
import type { Job } from "@/lib/types"
import { CreateJobModal } from "@/components/create-job-modal"
import { JobDetailsModal } from "@/components/job-details-modal"
import { ApplicantsModal } from "@/components/applicants-modal"
import { EditJobModal } from "@/components/edit-job-modal"
import { AdvancedJobFilters, type JobFilters } from "@/components/advanced-job-filters"

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false)
  const [advancedFilters, setAdvancedFilters] = useState<JobFilters>({
    salaryRange: [20000, 50000],
    countries: [],
    genderRequirement: "Any",
    contractPeriod: "",
    jobType: "",
    accommodationRequired: false,
  })
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isApplicantsModalOpen, setIsApplicantsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [jobs, setJobs] = useState(mockJobs)

  const handleCreateJob = (newJob: Omit<Job, "id">) => {
    const jobWithId: Job = {
      ...newJob,
      id: Math.max(...jobs.map((j) => j.id), 0) + 1,
    }
    setJobs([...jobs, jobWithId])
    setIsCreateModalOpen(false)
  }

  const handleUpdateJob = (updatedJob: Job) => {
    setJobs(jobs.map((job) => (job.id === updatedJob.id ? updatedJob : job)))
    setIsEditModalOpen(false)
  }

  const handleToggleJobStatus = (jobId: number) => {
    setJobs(
      jobs.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status: job.status === "active" ? "closed" : "active",
            }
          : job,
      ),
    )
  }

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.hiringCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.country.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "all" || job.status === statusFilter

      const matchesCountry = advancedFilters.countries.length === 0 || advancedFilters.countries.includes(job.country)

      const matchesGender =
        advancedFilters.genderRequirement === "Any" || job.genderRequirement === advancedFilters.genderRequirement

      const matchesContractPeriod =
        !advancedFilters.contractPeriod || job.contractPeriod === advancedFilters.contractPeriod

      const matchesAccommodation = !advancedFilters.accommodationRequired || job.foodAccommodation === "Provided"

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCountry &&
        matchesGender &&
        matchesContractPeriod &&
        matchesAccommodation
      )
    })
  }, [searchTerm, statusFilter, advancedFilters, jobs])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-red-100 text-red-800"
      case "draft":
        return "bg-gray-100 text-gray-800"
      case "reopened":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <PermissionGuard resource="jobs" action="view">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Jobs</h1>
            <p className="text-muted-foreground mt-2">Manage your job postings and openings</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Job
          </Button>
        </div>

        <CreateJobModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateJob}
        />

        <EditJobModal
          job={selectedJob}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSubmit={handleUpdateJob}
        />

        <JobDetailsModal
          job={selectedJob}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          onEdit={(job) => {
            setSelectedJob(job)
            setIsDetailsModalOpen(false)
          }}
          onViewApplicants={(job) => {
            setSelectedJob(job)
            setIsDetailsModalOpen(false)
            setIsApplicantsModalOpen(true)
          }}
        />

        <ApplicantsModal
          job={selectedJob}
          isOpen={isApplicantsModalOpen}
          onClose={() => setIsApplicantsModalOpen(false)}
        />

        {/* Search and Filter */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by position, company, or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
              <option value="draft">Draft</option>
              <option value="reopened">Reopened</option>
            </select>
          </div>
        </div>

        <AdvancedJobFilters
          isOpen={advancedFiltersOpen}
          onToggle={() => setAdvancedFiltersOpen(!advancedFiltersOpen)}
          onFilterChange={setAdvancedFilters}
        />

        {/* Jobs List */}
        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                No jobs found matching your criteria
              </CardContent>
            </Card>
          ) : (
            filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Briefcase className="w-5 h-5 text-primary" />
                        <h3 className="text-lg font-semibold">{job.position}</h3>
                        <Badge className={getStatusColor(job.status)}>
                          {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{job.hiringCompany}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{job.country}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{job.applicants} applicants</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{job.workersNeeded} workers needed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Deadline: {job.deadline}</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t flex gap-2 flex-wrap">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedJob(job)
                        setIsDetailsModalOpen(true)
                      }}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedJob(job)
                        setIsEditModalOpen(true)
                      }}
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedJob(job)
                        setIsApplicantsModalOpen(true)
                      }}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      View Applicants
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleJobStatus(job.id)}
                      className={
                        job.status === "active"
                          ? "text-red-600 hover:text-red-700"
                          : "text-green-600 hover:text-green-700"
                      }
                    >
                      {job.status === "active" ? (
                        <>
                          <ToggleRight className="w-4 h-4 mr-2" />
                          Close Job
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="w-4 h-4 mr-2" />
                          Activate Job
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </PermissionGuard>
  )
}
