"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Applicant } from "@/lib/types"

const STATUS_OPTIONS = [
  { value: "applied", label: "Applied", color: "bg-slate-100 text-slate-700" },
  { value: "cv_review", label: "CV/Document Review", color: "bg-blue-100 text-blue-700" },
  { value: "interview", label: "Interview", color: "bg-purple-100 text-purple-700" },
  { value: "passport_submitted", label: "Passport Submitted", color: "bg-indigo-100 text-indigo-700" },
  { value: "police_report", label: "Police Report", color: "bg-cyan-100 text-cyan-700" },
  { value: "work_permit", label: "Work Permit", color: "bg-teal-100 text-teal-700" },
  { value: "visa", label: "Visa", color: "bg-emerald-100 text-emerald-700" },
  { value: "labour_permit", label: "Labour Permit", color: "bg-green-100 text-green-700" },
  { value: "medical_exam", label: "Medical Examination", color: "bg-amber-100 text-amber-700" },
  { value: "air_ticket", label: "Air Ticket", color: "bg-orange-100 text-orange-700" },
  { value: "deployed", label: "Candidate Deployed", color: "bg-emerald-100 text-emerald-700" },
]

interface StatusChangeModalProps {
  isOpen: boolean
  onClose: () => void
  applicant: Applicant | null
  onStatusChange: (applicantId: number, newStatus: string) => void
}

export function StatusChangeModal({ isOpen, onClose, applicant, onStatusChange }: StatusChangeModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("")

  const handleStatusChange = () => {
    if (applicant && selectedStatus) {
      onStatusChange(applicant.id, selectedStatus)
      setSelectedStatus("")
      onClose()
    }
  }

  const currentStatus = applicant?.status || ""
  const currentStatusLabel = STATUS_OPTIONS.find((s) => s.value === currentStatus)?.label

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change Applicant Status</DialogTitle>
          <DialogDescription>Update the status for {applicant?.fullName}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Current Status:</p>
            <Badge className={STATUS_OPTIONS.find((s) => s.value === currentStatus)?.color}>{currentStatusLabel}</Badge>
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Select New Status:</p>
            <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
              {STATUS_OPTIONS.map((status) => (
                <button
                  key={status.value}
                  onClick={() => setSelectedStatus(status.value)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    selectedStatus === status.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Badge className={status.color}>{status.label}</Badge>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleStatusChange} disabled={!selectedStatus || selectedStatus === currentStatus}>
              Update Status
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
