"use client"

import { useState } from "react"
import { ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface AdvancedApplicantFiltersProps {
  onFilterChange: (filters: ApplicantFilters) => void
  isOpen: boolean
  onToggle: () => void
}

export interface ApplicantFilters {
  status: string[]
  gender: string
  educationalLevel: string
  skills: string[]
}

const STATUS_OPTIONS = [
  "applied",
  "cv_review",
  "interview",
  "passport_submitted",
  "police_report",
  "work_permit",
  "visa",
  "labour_permit",
  "medical_exam",
  "air_ticket",
  "deployed",
]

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

const GENDER_OPTIONS = ["Any", "Male", "Female"]
const EDUCATION_LEVELS = ["High School", "Bachelor", "Master", "Diploma"]
const SKILLS_OPTIONS = [
  "Construction",
  "Leadership",
  "Welding",
  "Safety",
  "Nursing",
  "Patient Care",
  "Electrical",
  "Plumbing",
  "Carpentry",
  "Painting",
]

export function AdvancedApplicantFilters({ onFilterChange, isOpen, onToggle }: AdvancedApplicantFiltersProps) {
  const [filters, setFilters] = useState<ApplicantFilters>({
    status: [],
    gender: "Any",
    educationalLevel: "",
    skills: [],
  })

  const handleFilterChange = (newFilters: Partial<ApplicantFilters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFilterChange(updatedFilters)
  }

  const toggleStatus = (status: string) => {
    const updated = filters.status.includes(status)
      ? filters.status.filter((s) => s !== status)
      : [...filters.status, status]
    handleFilterChange({ status: updated })
  }

  const toggleSkill = (skill: string) => {
    const updated = filters.skills.includes(skill)
      ? filters.skills.filter((s) => s !== skill)
      : [...filters.skills, skill]
    handleFilterChange({ skills: updated })
  }

  const resetFilters = () => {
    const defaultFilters: ApplicantFilters = {
      status: [],
      gender: "Any",
      educationalLevel: "",
      skills: [],
    }
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  return (
    <div className="space-y-4">
      <Button variant="outline" onClick={onToggle} className="w-full justify-between bg-transparent">
        <span>Advanced Filters</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </Button>

      {isOpen && (
        <Card className="p-6 space-y-6">
          {/* Status */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Application Status</label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {STATUS_OPTIONS.map((status) => (
                <label key={status} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.status.includes(status)}
                    onChange={() => toggleStatus(status)}
                    className="w-4 h-4 rounded border-input"
                  />
                  <span className="text-sm">{STATUS_LABELS[status]}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Gender</label>
            <select
              value={filters.gender}
              onChange={(e) => handleFilterChange({ gender: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {GENDER_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Educational Level */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Educational Level</label>
            <select
              value={filters.educationalLevel}
              onChange={(e) => handleFilterChange({ educationalLevel: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Levels</option>
              {EDUCATION_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Skills</label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {SKILLS_OPTIONS.map((skill) => (
                <label key={skill} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.skills.includes(skill)}
                    onChange={() => toggleSkill(skill)}
                    className="w-4 h-4 rounded border-input"
                  />
                  <span className="text-sm">{skill}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <Button variant="outline" onClick={resetFilters} className="w-full bg-transparent">
            <X className="w-4 h-4 mr-2" />
            Reset Filters
          </Button>
        </Card>
      )}
    </div>
  )
}
