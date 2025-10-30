"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, MapPin, Users, Calendar, DollarSign, CheckCircle } from "lucide-react"
import type { Job } from "@/lib/types"

interface JobDetailsModalProps {
  job: Job | null
  isOpen: boolean
  onClose: () => void
  onEdit: (job: Job) => void
  onViewApplicants: (job: Job) => void
}

export function JobDetailsModal({ job, isOpen, onClose, onEdit, onViewApplicants }: JobDetailsModalProps) {
  if (!job) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl w-[95vw] max-h-[95vh] overflow-y-auto rounded-2xl shadow-2xl border-0 p-0">
        <DialogHeader className="border-b border-slate-200 px-6 py-6 sticky top-0 z-10 bg-white">
          <DialogTitle className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold">{job.position}</span>
              <p className="text-sm text-muted-foreground mt-1">{job.hiringCompany}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-slate-200">
              <X className="w-5 h-5" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 px-6 py-6">
          {/* Status Badge */}
          <div className="flex justify-end">
            <Badge className={job.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
            </Badge>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Country</p>
                <p className="font-semibold">{job.country}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Applicants</p>
                <p className="font-semibold">{job.applicants}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Salary</p>
                <p className="font-semibold">{job.salaryLocal}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Deadline</p>
                <p className="font-semibold">{job.deadline}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Job Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{job.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                Job Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{job.requirements}</p>
            </CardContent>
          </Card>

          {/* Work Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Work Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Working Hours</p>
                  <p className="font-semibold">{job.workingHours}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Overtime Policy</p>
                  <p className="font-semibold">{job.overtimePolicy}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Annual Leave</p>
                  <p className="font-semibold">{job.annualLeave}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contract Period</p>
                  <p className="font-semibold">{job.contractPeriod}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Food & Accommodation</p>
                  <p className="font-semibold">{job.foodAccommodation}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Gender Requirement</p>
                <p className="font-semibold">{job.genderRequirement}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Job Posted</p>
                <p className="font-semibold">{job.posted}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Interview Dates</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {job.interviewDates.map((date, idx) => (
                    <Badge key={idx} variant="outline">
                      {date}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t">
            <Button onClick={() => onEdit(job)} className="flex-1">
              Edit Job
            </Button>
            <Button onClick={() => onViewApplicants(job)} variant="outline" className="flex-1">
              View Applicants
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
