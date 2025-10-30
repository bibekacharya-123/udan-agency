"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  FileText,
  CheckCircle,
  AlertCircle,
  Download,
  Edit,
} from "lucide-react"
import type { Agent } from "@/lib/types"

interface AgentDetailsModalProps {
  agent: Agent | null
  isOpen: boolean
  onClose: () => void
  onEdit?: (agent: Agent) => void
}

export function AgentDetailsModal({ agent, isOpen, onClose, onEdit }: AgentDetailsModalProps) {
  if (!agent) return null

  const getVerificationColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-emerald-100 text-emerald-700 border-emerald-300"
      case "pending":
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[95vw] max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border-0">
        <DialogHeader className="border-b border-slate-200 pb-6 sticky top-0 bg-white z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {getInitials(agent.name)}
                </div>
                <div>
                  <DialogTitle className="text-2xl font-bold text-slate-900">{agent.name}</DialogTitle>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <Badge className={`${getVerificationColor(agent.verificationStatus)} border font-semibold text-xs`}>
                      {agent.verificationStatus === "verified" && <CheckCircle className="w-3 h-3 mr-1" />}
                      {agent.verificationStatus === "pending" && <AlertCircle className="w-3 h-3 mr-1" />}
                      {agent.verificationStatus.charAt(0).toUpperCase() + agent.verificationStatus.slice(1)}
                    </Badge>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300 text-xs">
                      {agent.userType === "permanent" ? "Permanent" : "Temporary"}
                    </Badge>
                  </div>
                </div>
              </div>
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

        <div className="space-y-6 py-6 px-2 sm:px-4 overflow-x-auto">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Status</p>
                    <Badge className="mt-2 bg-emerald-100 text-emerald-700 border-emerald-300 text-xs">
                      {agent.status === "active" ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Phone Verified</p>
                    <Badge
                      className={`mt-2 text-xs ${agent.phoneVerified ? "bg-emerald-100 text-emerald-700 border-emerald-300" : "bg-amber-100 text-amber-700 border-amber-300"}`}
                    >
                      {agent.phoneVerified ? "Verified" : "Pending"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Joining Date</p>
                    <p className="text-base font-semibold text-slate-900 mt-2">{agent.joiningDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Personal Information */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-1">Full Name</p>
                  <p className="text-base font-semibold text-slate-900">{agent.name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-1">Date of Birth</p>
                  <p className="text-base font-semibold text-slate-900">{agent.dateOfBirth}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Email</p>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary/60" />
                    <p className="text-base font-semibold text-slate-900 break-all">{agent.email}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Phone Number</p>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary/60" />
                    <p className="text-base font-semibold text-slate-900">{agent.phone}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Location</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary/60" />
                    <p className="text-base font-semibold text-slate-900">{agent.location}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Address Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Permanent Address</p>
                  <p className="text-base text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">
                    {agent.permanentAddress}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Temporary Address</p>
                  <p className="text-base text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">
                    {agent.temporaryAddress}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Contact Name</p>
                  <p className="text-base font-semibold text-slate-900">{agent.emergencyContactName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Contact Number</p>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary/60" />
                    <p className="text-base font-semibold text-slate-900">{agent.emergencyContactNumber}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document Information */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Document Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Citizenship Number</p>
                  <p className="text-base font-semibold text-slate-900 font-mono">{agent.citizenshipNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium mb-2">Issue Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary/60" />
                    <p className="text-base font-semibold text-slate-900">{agent.citizenshipIssueDate}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
                <Download className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">Citizenship Document</p>
                  <p className="text-xs text-blue-700">Click to download or view document</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            {onEdit && (
              <Button onClick={() => onEdit(agent)} className="flex-1 gap-2">
                <Edit className="w-4 h-4" />
                Edit Agent
              </Button>
            )}
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
