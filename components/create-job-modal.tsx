"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Plus, Trash2 } from "lucide-react"
import type { Job } from "@/lib/types"

interface CreateJobModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (job: Omit<Job, "id">) => void
}

export function CreateJobModal({ isOpen, onClose, onSubmit }: CreateJobModalProps) {
  const [formData, setFormData] = useState({
    position: "",
    hiringCompany: "",
    country: "",
    salaryNepali: "",
    salaryLocal: "",
    salaryLocalCurrency: "",
    jobType: [] as string[],
    description: "",
    workingHours: "",
    overtimePolicy: "",
    annualLeave: "",
    contractPeriod: "",
    foodAccommodation: "",
    genderRequirement: "",
    posted: new Date().toISOString().split("T")[0],
    interviewDates: [] as string[],
    lotNumber: "",
    workersNeeded: 1,
    maxApplications: 100,
    deadline: "",
    requirements: [] as string[],
  })

  const [newInterviewDate, setNewInterviewDate] = useState("")
  const [newRequirement, setNewRequirement] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleJobTypeChange = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      jobType: prev.jobType.includes(type) ? prev.jobType.filter((t) => t !== type) : [...prev.jobType, type],
    }))
  }

  const addInterviewDate = () => {
    if (newInterviewDate.trim()) {
      setFormData((prev) => ({
        ...prev,
        interviewDates: [...prev.interviewDates, newInterviewDate],
      }))
      setNewInterviewDate("")
    }
  }

  const removeInterviewDate = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      interviewDates: prev.interviewDates.filter((_, i) => i !== index),
    }))
  }

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setFormData((prev) => ({
        ...prev,
        requirements: [...prev.requirements, newRequirement],
      }))
      setNewRequirement("")
    }
  }

  const removeRequirement = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newJob: Omit<Job, "id"> = {
      position: formData.position,
      hiringCompany: formData.hiringCompany,
      country: formData.country,
      salaryNepali: formData.salaryNepali,
      salaryLocal: `${formData.salaryLocal} ${formData.salaryLocalCurrency}`,
      description: formData.description,
      workingHours: formData.workingHours,
      overtimePolicy: formData.overtimePolicy,
      annualLeave: formData.annualLeave,
      contractPeriod: formData.contractPeriod,
      foodAccommodation: formData.foodAccommodation,
      genderRequirement: formData.genderRequirement,
      posted: formData.posted,
      interviewDates: formData.interviewDates.join(", "),
      lotNumber: formData.lotNumber,
      status: "draft",
      applicants: 0,
      maxApplications: formData.maxApplications,
      workersNeeded: formData.workersNeeded,
      deadline: formData.deadline,
      requirements: formData.requirements.join(", "),
      canReopen: true,
    }

    onSubmit(newJob)
    setFormData({
      position: "",
      hiringCompany: "",
      country: "",
      salaryNepali: "",
      salaryLocal: "",
      salaryLocalCurrency: "",
      jobType: [],
      description: "",
      workingHours: "",
      overtimePolicy: "",
      annualLeave: "",
      contractPeriod: "",
      foodAccommodation: "",
      genderRequirement: "",
      posted: new Date().toISOString().split("T")[0],
      interviewDates: [],
      lotNumber: "",
      workersNeeded: 1,
      maxApplications: 100,
      deadline: "",
      requirements: [],
    })
    setNewInterviewDate("")
    setNewRequirement("")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <CardHeader className="sticky top-0 bg-white border-b flex items-center justify-between">
          <CardTitle className="text-2xl">Create New Job Posting</CardTitle>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </CardHeader>

        <CardContent className="pt-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information Section */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-bold text-primary">Basic Information</h3>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Company Name *</label>
                  <input
                    type="text"
                    name="hiringCompany"
                    value={formData.hiringCompany}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Job Title *</label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    placeholder="e.g., Construction Worker"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Salary in NRP *</label>
                  <input
                    type="text"
                    name="salaryNepali"
                    value={formData.salaryNepali}
                    onChange={handleInputChange}
                    placeholder="e.g., ₹35,000"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="grid gap-2 grid-cols-2">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-foreground">Salary Amount *</label>
                    <input
                      type="text"
                      name="salaryLocal"
                      value={formData.salaryLocal}
                      onChange={handleInputChange}
                      placeholder="e.g., 3500"
                      required
                      className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-foreground">Currency *</label>
                    <select
                      name="salaryLocalCurrency"
                      value={formData.salaryLocalCurrency}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    >
                      <option value="">Select</option>
                      <option value="SAR">SAR (Saudi Arabia)</option>
                      <option value="AED">AED (UAE)</option>
                      <option value="QAR">QAR (Qatar)</option>
                      <option value="KWD">KWD (Kuwait)</option>
                      <option value="BHD">BHD (Bahrain)</option>
                      <option value="OMR">OMR (Oman)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Country *</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="">Select Country</option>
                    <option value="Saudi Arabia">Saudi Arabia</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Qatar">Qatar</option>
                    <option value="Kuwait">Kuwait</option>
                    <option value="Bahrain">Bahrain</option>
                    <option value="Oman">Oman</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-foreground">Job Type</label>
                <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
                  {["Full Time", "Urgent", "Free Ticket", "Visa"].map((type) => (
                    <label
                      key={type}
                      className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-input hover:bg-primary/5 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.jobType.includes(type)}
                        onChange={() => handleJobTypeChange(type)}
                        className="w-4 h-4 rounded border-input accent-primary"
                      />
                      <span className="text-sm font-medium">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Job Description */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-foreground">Job Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the job responsibilities and requirements..."
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                />
              </div>
            </div>

            {/* Work Details Section */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-bold text-primary">Work Details</h3>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Working Hours *</label>
                  <input
                    type="text"
                    name="workingHours"
                    value={formData.workingHours}
                    onChange={handleInputChange}
                    placeholder="e.g., 8 hours/day"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Overtime Policy *</label>
                  <input
                    type="text"
                    name="overtimePolicy"
                    value={formData.overtimePolicy}
                    onChange={handleInputChange}
                    placeholder="e.g., 1.5x after 8 hours"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Annual Leave *</label>
                  <input
                    type="text"
                    name="annualLeave"
                    value={formData.annualLeave}
                    onChange={handleInputChange}
                    placeholder="e.g., 30 days"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Contract Period *</label>
                  <input
                    type="text"
                    name="contractPeriod"
                    value={formData.contractPeriod}
                    onChange={handleInputChange}
                    placeholder="e.g., 2 years"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Food & Accommodation *</label>
                  <input
                    type="text"
                    name="foodAccommodation"
                    value={formData.foodAccommodation}
                    onChange={handleInputChange}
                    placeholder="e.g., Provided / Not Provided / Partial"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Quick Information Section */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-bold text-primary">Quick Information</h3>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Gender Requirement *</label>
                  <select
                    name="genderRequirement"
                    value={formData.genderRequirement}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Any">Any</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Job Posted Date</label>
                  <input
                    type="date"
                    name="posted"
                    value={formData.posted}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="block text-sm font-semibold text-foreground">Interview Dates *</label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={newInterviewDate}
                      onChange={(e) => setNewInterviewDate(e.target.value)}
                      className="flex-1 px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <Button
                      type="button"
                      onClick={addInterviewDate}
                      className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                  {formData.interviewDates.length > 0 && (
                    <div className="space-y-2">
                      {formData.interviewDates.map((date, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-primary/5 p-3 rounded-lg border border-primary/20"
                        >
                          <span className="text-sm font-medium text-foreground">{date}</span>
                          <button
                            type="button"
                            onClick={() => removeInterviewDate(index)}
                            className="p-1 hover:bg-red-100 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {formData.interviewDates.length === 0 && (
                    <p className="text-sm text-muted-foreground italic">No interview dates added yet</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Application Deadline *</label>
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Workers Needed *</label>
                  <input
                    type="number"
                    name="workersNeeded"
                    value={formData.workersNeeded}
                    onChange={handleInputChange}
                    min="1"
                    required
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground">Max Applications</label>
                  <input
                    type="number"
                    name="maxApplications"
                    value={formData.maxApplications}
                    onChange={handleInputChange}
                    min="1"
                    className="w-full px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Job Requirements Section */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-lg font-bold text-primary">Job Requirements</h3>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-foreground">Required Skills & Qualifications</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    placeholder="e.g., 5 years experience, Fluent English"
                    className="flex-1 px-4 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addRequirement()
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={addRequirement}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
                {formData.requirements.length > 0 && (
                  <div className="space-y-2">
                    {formData.requirements.map((req, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-primary/5 p-3 rounded-lg border border-primary/20"
                      >
                        <span className="text-sm font-medium text-foreground">• {req}</span>
                        <button
                          type="button"
                          onClick={() => removeRequirement(index)}
                          className="p-1 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {formData.requirements.length === 0 && (
                  <p className="text-sm text-muted-foreground italic">No requirements added yet</p>
                )}
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 justify-end pt-6 border-t">
              <Button type="button" variant="outline" onClick={onClose} className="px-6 py-2.5 bg-transparent">
                Cancel
              </Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5">
                Create Job
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
