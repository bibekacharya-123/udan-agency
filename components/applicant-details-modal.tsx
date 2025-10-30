"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Mail, Phone, MapPin, User, FileText, Briefcase, Award, Users } from "lucide-react"
import type { Applicant, Job } from "@/lib/types"

interface ApplicantDetailsModalProps {
  applicant: Applicant | null
  job: Job | null
  isOpen: boolean
  onClose: () => void
  onStatusChange?: (applicant: Applicant) => void
}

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

export function ApplicantDetailsModal({ applicant, job, isOpen, onClose, onStatusChange }: ApplicantDetailsModalProps) {
  if (!applicant) return null

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[98vw] max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border-0">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 pb-4 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl shadow-lg border-2 border-primary/20 flex-shrink-0">
              {getInitials(applicant.fullName)}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold text-slate-900 truncate">{applicant.fullName}</h2>
              {job && (
                <p className="text-slate-600 text-sm mt-1 truncate">
                  {job.position} at {job.hiringCompany}
                </p>
              )}
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge className={`${STATUS_COLORS[applicant.status]} border font-semibold text-xs`}>
                  {STATUS_LABELS[applicant.status]}
                </Badge>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-4 px-2 overflow-x-auto">
          {/* Job Information */}
          {job && (
            <Card className="border-slate-200 bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  Job Position
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-600 font-medium">Position</p>
                    <p className="text-sm font-bold text-primary mt-1">{job.position}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 font-medium">Company</p>
                    <p className="text-sm font-bold text-slate-900 mt-1">{job.hiringCompany}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 font-medium">Country</p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{job.country}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 font-medium">Salary</p>
                    <p className="text-sm font-semibold text-emerald-600 mt-1">{job.salaryNepali}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Referenced By */}
          <Card className="border-slate-200 bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Referenced By
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 font-medium">Agent Name</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">John Doe</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium">Contact</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">+977-9841234567</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 font-medium">Full Name</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{applicant.fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium">Gender</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{applicant.gender}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium">Education</p>
                  <Badge variant="outline" className="text-xs mt-1">
                    {applicant.educationalLevel}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-600 font-medium mb-2">Email</p>
                  <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <Mail className="w-3 h-3 text-primary/60 flex-shrink-0" />
                    <p className="text-xs font-semibold text-slate-900 break-all">{applicant.email}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium mb-2">Phone</p>
                  <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <Phone className="w-3 h-3 text-primary/60 flex-shrink-0" />
                    <p className="text-xs font-semibold text-slate-900">{applicant.contactNumber}</p>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-slate-600 font-medium mb-2">Address</p>
                  <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <MapPin className="w-3 h-3 text-primary/60 flex-shrink-0" />
                    <p className="text-xs font-semibold text-slate-900">{applicant.address}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Passport Information */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                Passport Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {applicant.passportImage && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-slate-600 font-medium mb-2">Passport Image</p>
                    <div className="relative w-full h-64 bg-slate-100 rounded-lg border border-slate-200 overflow-hidden">
                      <img
                        src={applicant.passportImage || "/placeholder.svg"}
                        alt="Passport"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-xs text-slate-600 font-medium">Passport Number</p>
                  <p className="text-sm font-semibold text-slate-900 font-mono mt-1">{applicant.passportNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium">Issue Date</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{applicant.passportIssueDate}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-medium">Expiry Date</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{applicant.passportExpireDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          {applicant.skills && applicant.skills.length > 0 && (
            <Card className="border-slate-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {applicant.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-primary/20 text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2 border-t border-slate-200">
            {onStatusChange && (
              <Button
                onClick={() => onStatusChange(applicant)}
                className="flex-1 bg-primary hover:bg-primary/90 text-sm"
              >
                Change Status
              </Button>
            )}
            <Button onClick={onClose} variant="outline" className="flex-1 text-sm bg-transparent">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
