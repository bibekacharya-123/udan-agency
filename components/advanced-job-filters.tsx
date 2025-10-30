"use client"

import { useState } from "react"
import { ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface AdvancedFiltersProps {
  onFilterChange: (filters: JobFilters) => void
  isOpen: boolean
  onToggle: () => void
}

export interface JobFilters {
  salaryRange: [number, number]
  countries: string[]
  genderRequirement: string
  contractPeriod: string
  jobType: string
  accommodationRequired: boolean
}

const COUNTRIES = [
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Malaysia",
  "Singapore",
  "Thailand",
  "Japan",
]

const CONTRACT_PERIODS = ["2 years", "3 years", "1 year", "6 months"]
const GENDER_OPTIONS = ["Any", "Male", "Female"]
const JOB_TYPES = ["Construction", "Domestic", "Healthcare", "Industrial", "Hospitality", "Security"]

export function AdvancedJobFilters({ onFilterChange, isOpen, onToggle }: AdvancedFiltersProps) {
  const [filters, setFilters] = useState<JobFilters>({
    salaryRange: [20000, 50000],
    countries: [],
    genderRequirement: "Any",
    contractPeriod: "",
    jobType: "",
    accommodationRequired: false,
  })

  const handleFilterChange = (newFilters: Partial<JobFilters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFilterChange(updatedFilters)
  }

  const toggleCountry = (country: string) => {
    const updated = filters.countries.includes(country)
      ? filters.countries.filter((c) => c !== country)
      : [...filters.countries, country]
    handleFilterChange({ countries: updated })
  }

  const resetFilters = () => {
    const defaultFilters: JobFilters = {
      salaryRange: [20000, 50000],
      countries: [],
      genderRequirement: "Any",
      contractPeriod: "",
      jobType: "",
      accommodationRequired: false,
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
          {/* Salary Range */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Salary Range (NPR)</label>
            <div className="flex gap-4 items-center">
              <input
                type="number"
                value={filters.salaryRange[0]}
                onChange={(e) =>
                  handleFilterChange({
                    salaryRange: [Number(e.target.value), filters.salaryRange[1]],
                  })
                }
                className="flex-1 px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Min"
              />
              <span className="text-muted-foreground">to</span>
              <input
                type="number"
                value={filters.salaryRange[1]}
                onChange={(e) =>
                  handleFilterChange({
                    salaryRange: [filters.salaryRange[0], Number(e.target.value)],
                  })
                }
                className="flex-1 px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Max"
              />
            </div>
          </div>

          {/* Countries */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Countries</label>
            <div className="grid grid-cols-2 gap-2">
              {COUNTRIES.map((country) => (
                <label key={country} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.countries.includes(country)}
                    onChange={() => toggleCountry(country)}
                    className="w-4 h-4 rounded border-input"
                  />
                  <span className="text-sm">{country}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Gender Requirement */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Gender Requirement</label>
            <select
              value={filters.genderRequirement}
              onChange={(e) => handleFilterChange({ genderRequirement: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {GENDER_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Contract Period */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Contract Period</label>
            <select
              value={filters.contractPeriod}
              onChange={(e) => handleFilterChange({ contractPeriod: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Periods</option>
              {CONTRACT_PERIODS.map((period) => (
                <option key={period} value={period}>
                  {period}
                </option>
              ))}
            </select>
          </div>

          {/* Job Type */}
          <div>
            <label className="text-sm font-semibold mb-3 block">Job Type</label>
            <select
              value={filters.jobType}
              onChange={(e) => handleFilterChange({ jobType: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Types</option>
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Accommodation */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="accommodation"
              checked={filters.accommodationRequired}
              onChange={(e) => handleFilterChange({ accommodationRequired: e.target.checked })}
              className="w-4 h-4 rounded border-input"
            />
            <label htmlFor="accommodation" className="text-sm font-medium cursor-pointer">
              Accommodation Provided
            </label>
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
