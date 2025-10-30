"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { X, Mail, Phone, Calendar, Download, MessageSquare, Users } from "lucide-react"
import type { Job } from "@/lib/types"
import { mockApplicants } from "@/lib/mock-data"

interface ApplicantsModalProps {
  job: Job | null
  isOpen: boolean
  onClose: () => void
}

export function ApplicantsModal({ job, isOpen, onClose }: ApplicantsModalProps) {
  if (!job) return null

  const applicants = mockApplicants.filter((a) => a.jobId === job.id)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hired":
        return "bg-emerald-100 text-emerald-700 border-emerald-300"
      case "interviewed":
        return "bg-blue-100 text-blue-700 border-blue-300"
      case "shortlisted":
        return "bg-amber-100 text-amber-700 border-amber-300"
      case "rejected":
        return "bg-red-100 text-red-700 border-red-300"
      default:
        return "bg-slate-100 text-slate-700 border-slate-300"
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const statusOptions = ["applied", "shortlisted", "interviewed", "hired", "rejected"]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-[95vw] max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border-0">
        <DialogHeader className="border-b border-slate-200 pb-6 sticky top-0 bg-white z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <DialogTitle className="text-2xl font-bold text-slate-900">{job.position}</DialogTitle>
              </div>
              <p className="text-sm text-slate-500 mb-3">
                {job.hiringCompany} • {job.country}
              </p>
              <Badge className="bg-primary/15 text-primary border-primary/30 px-3 py-1.5 text-sm font-semibold">
                {applicants.length} {applicants.length === 1 ? "Applicant" : "Applicants"}
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-6 px-2 sm:px-4 overflow-x-auto">
          {applicants.length === 0 ? (
            <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
              <CardContent className="pt-16 pb-16 text-center">
                <div className="text-slate-300 mb-4">
                  <Users className="w-16 h-16 mx-auto opacity-40" />
                </div>
                <p className="text-slate-600 font-semibold text-lg mb-1">No applicants yet</p>
                <p className="text-sm text-slate-500">Applicants will appear here when they apply for this position</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {applicants.map((applicant) => (
                <Card
                  key={applicant.id}
                  className="hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-primary/40 overflow-hidden bg-white"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center text-white font-bold text-sm sm:text-base shadow-lg">
                          {getInitials(applicant.name)}
                        </div>
                      </div>

                      <div className="flex-1 w-full min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                          <div className="flex-1">
                            <h3 className="font-bold text-base sm:text-lg text-slate-900">{applicant.name}</h3>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1">{applicant.experience}</p>
                          </div>
                          <Badge
                            className={`${getStatusColor(applicant.status)} border font-semibold px-2 sm:px-3 py-1 text-xs sm:text-sm whitespace-nowrap`}
                          >
                            {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <div className="flex items-center gap-2 min-w-0">
                            <Mail className="w-4 h-4 text-primary/60 flex-shrink-0" />
                            <span className="text-xs sm:text-sm text-slate-700 truncate">{applicant.email}</span>
                          </div>
                          <div className="flex items-center gap-2 min-w-0">
                            <Phone className="w-4 h-4 text-primary/60 flex-shrink-0" />
                            <span className="text-xs sm:text-sm text-slate-700 truncate">{applicant.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 min-w-0">
                            <Calendar className="w-4 h-4 text-primary/60 flex-shrink-0" />
                            <span className="text-xs sm:text-sm text-slate-700 truncate">{applicant.appliedDate}</span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-stretch sm:items-center">
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-2 border-slate-300 hover:bg-slate-100 text-slate-700 bg-white hover:border-primary/50 transition-all text-xs sm:text-sm"
                          >
                            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span className="hidden sm:inline">Resume</span>
                            <span className="sm:hidden">View</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-2 border-slate-300 hover:bg-slate-100 text-slate-700 bg-white hover:border-primary/50 transition-all text-xs sm:text-sm"
                          >
                            <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span className="hidden sm:inline">Message</span>
                            <span className="sm:hidden">Chat</span>
                          </Button>
                          <div className="flex-1" />
                          <select
                            defaultValue={applicant.status}
                            className="px-2 sm:px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white text-slate-700 hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                          >
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
