"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Upload, Plus, Trash2, AlertCircle } from "lucide-react"
import type { Applicant, WorkExperience, Training } from "@/lib/types"

interface AddApplicantModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (applicant: Omit<Applicant, "id" | "appliedDate">) => void
}

export function AddApplicantModal({ isOpen, onClose, onSubmit }: AddApplicantModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contactNumber: "",
    gender: "",
    address: "",
    passportNumber: "",
    passportIssueDate: "",
    passportExpireDate: "",
    educationalLevel: "",
    skills: [] as string[],
    workExperience: [] as WorkExperience[],
    training: [] as Training[],
    status: "applied" as const,
    jobId: 1,
  })

  const [newSkill, setNewSkill] = useState("")
  const [passportImage, setPassportImage] = useState<File | null>(null)
  const [profileImage, setProfileImage] = useState<File | null>(null)
  const [cvFile, setCvFile] = useState<File | null>(null)

  const [workExpForm, setWorkExpForm] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    description: "",
  })

  const [trainingForm, setTrainingForm] = useState({
    name: "",
    institution: "",
    date: "",
    certificate: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }))
      setNewSkill("")
    }
  }

  const handleRemoveSkill = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }))
  }

  const handleAddWorkExperience = () => {
    if (workExpForm.company && workExpForm.position && workExpForm.startDate) {
      const newExp: WorkExperience = {
        id: Date.now().toString(),
        ...workExpForm,
      }
      setFormData((prev) => ({
        ...prev,
        workExperience: [...prev.workExperience, newExp],
      }))
      setWorkExpForm({
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        description: "",
      })
    }
  }

  const handleRemoveWorkExperience = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.filter((exp) => exp.id !== id),
    }))
  }

  const handleAddTraining = () => {
    if (trainingForm.name && trainingForm.institution && trainingForm.date) {
      const newTraining: Training = {
        id: Date.now().toString(),
        ...trainingForm,
      }
      setFormData((prev) => ({
        ...prev,
        training: [...prev.training, newTraining],
      }))
      setTrainingForm({
        name: "",
        institution: "",
        date: "",
        certificate: "",
      })
    }
  }

  const handleRemoveTraining = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      training: prev.training.filter((t) => t.id !== id),
    }))
  }

  const isPassportExpiringSoon = () => {
    if (!formData.passportExpireDate) return false
    const expireDate = new Date(formData.passportExpireDate)
    const sixMonthsFromNow = new Date()
    sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)
    return expireDate < sixMonthsFromNow
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newApplicant: Omit<Applicant, "id" | "appliedDate"> = {
      ...formData,
      passportImage: passportImage?.name,
      profileImage: profileImage?.name,
      cv: cvFile?.name,
    }

    onSubmit(newApplicant)
    setFormData({
      fullName: "",
      email: "",
      contactNumber: "",
      gender: "",
      address: "",
      passportNumber: "",
      passportIssueDate: "",
      passportExpireDate: "",
      educationalLevel: "",
      skills: [],
      workExperience: [],
      training: [],
      status: "applied",
      jobId: 1,
    })
    setNewSkill("")
    setPassportImage(null)
    setProfileImage(null)
    setCvFile(null)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4 backdrop-blur-sm overflow-y-auto">
      <Card className="w-full max-w-2xl sm:max-w-3xl lg:max-w-5xl my-4 sm:my-8 shadow-2xl">
        <CardHeader className="sticky top-0 bg-gradient-to-r from-primary to-primary/80 text-white border-b flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-6">
          <div className="flex-1">
            <CardTitle className="text-xl sm:text-2xl">Add New Applicant</CardTitle>
            <p className="text-xs sm:text-sm text-white/80 mt-1">Fill in all the details to register a new applicant</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        </CardHeader>

        <CardContent className="pt-4 sm:pt-8 px-4 sm:px-6 pb-4 sm:pb-8 max-h-[calc(100vh-200px)] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* Personal Information Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Personal Information</h3>
              </div>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Contact Number *</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    placeholder="e.g., +977-9841234567"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter full address"
                    required
                    rows={2}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Passport Information Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Passport Information</h3>
              </div>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Passport Number *</label>
                  <input
                    type="text"
                    name="passportNumber"
                    value={formData.passportNumber}
                    onChange={handleInputChange}
                    placeholder="Enter passport number"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Issue Date *</label>
                  <input
                    type="date"
                    name="passportIssueDate"
                    value={formData.passportIssueDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Expiry Date *</label>
                  <input
                    type="date"
                    name="passportExpireDate"
                    value={formData.passportExpireDate}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border rounded-lg bg-background focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                      isPassportExpiringSoon() ? "border-red-500 focus:ring-red-500" : "border-input focus:ring-primary"
                    }`}
                  />
                  {isPassportExpiringSoon() && (
                    <div className="flex items-center gap-2 text-red-600 text-xs sm:text-sm mt-1">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>Passport expires in less than 6 months</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Passport Image *</label>
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-3 sm:p-4 text-center hover:border-primary/60 transition-colors cursor-pointer">
                    <input
                      type="file"
                      onChange={(e) => setPassportImage(e.target.files?.[0] || null)}
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      id="passport-upload"
                      required
                    />
                    <label htmlFor="passport-upload" className="cursor-pointer">
                      <Upload className="w-5 sm:w-6 h-5 sm:h-6 text-primary/60 mx-auto mb-1" />
                      <p className="text-xs font-semibold text-foreground truncate">
                        {passportImage ? passportImage.name : "Upload passport"}
                      </p>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Education</h3>
              </div>
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-semibold text-foreground">Educational Level *</label>
                <select
                  name="educationalLevel"
                  value={formData.educationalLevel}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">Select Educational Level</option>
                  <option value="Primary">Primary</option>
                  <option value="Secondary">Secondary</option>
                  <option value="High School">High School</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Bachelor">Bachelor's Degree</option>
                  <option value="Master">Master's Degree</option>
                  <option value="PhD">PhD</option>
                </select>
              </div>
            </div>

            {/* Work Experience Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Work Experience</h3>
              </div>
              <div className="space-y-3 sm:space-y-4 bg-slate-50 p-3 sm:p-4 rounded-lg border border-slate-200">
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={workExpForm.company}
                    onChange={(e) => setWorkExpForm({ ...workExpForm, company: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Position"
                    value={workExpForm.position}
                    onChange={(e) => setWorkExpForm({ ...workExpForm, position: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <input
                    type="date"
                    placeholder="Start Date"
                    value={workExpForm.startDate}
                    onChange={(e) => setWorkExpForm({ ...workExpForm, startDate: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <input
                    type="date"
                    placeholder="End Date"
                    value={workExpForm.endDate}
                    onChange={(e) => setWorkExpForm({ ...workExpForm, endDate: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <textarea
                    placeholder="Job Description"
                    value={workExpForm.description}
                    onChange={(e) => setWorkExpForm({ ...workExpForm, description: e.target.value })}
                    rows={2}
                    className="sm:col-span-2 px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  />
                </div>
                <Button
                  type="button"
                  onClick={handleAddWorkExperience}
                  className="w-full bg-primary hover:bg-primary/90 text-white gap-2 text-sm py-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Experience
                </Button>
              </div>

              {formData.workExperience.length > 0 && (
                <div className="space-y-2 sm:space-y-3">
                  {formData.workExperience.map((exp) => (
                    <div
                      key={exp.id}
                      className="bg-white p-3 sm:p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm sm:text-base text-foreground truncate">
                            {exp.position}
                          </h4>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">{exp.company}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {exp.startDate} to {exp.endDate || "Present"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveWorkExperience(exp.id)}
                          className="p-1 hover:bg-red-100 rounded transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                      {exp.description && <p className="text-xs sm:text-sm text-foreground">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Skills Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Skills</h3>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Add a skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddSkill())}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
                <Button
                  type="button"
                  onClick={handleAddSkill}
                  className="bg-primary hover:bg-primary/90 text-white gap-2 text-sm py-2 w-full sm:w-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="bg-primary/10 text-primary px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium flex items-center gap-2 border border-primary/20"
                    >
                      <span className="truncate">{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(index)}
                        className="hover:text-red-600 transition-colors flex-shrink-0"
                      >
                        <X className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Training Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Training & Certifications</h3>
              </div>
              <div className="space-y-3 sm:space-y-4 bg-slate-50 p-3 sm:p-4 rounded-lg border border-slate-200">
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Training Name"
                    value={trainingForm.name}
                    onChange={(e) => setTrainingForm({ ...trainingForm, name: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Training Institution"
                    value={trainingForm.institution}
                    onChange={(e) => setTrainingForm({ ...trainingForm, institution: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <input
                    type="date"
                    value={trainingForm.date}
                    onChange={(e) => setTrainingForm({ ...trainingForm, date: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Certificate Number"
                    value={trainingForm.certificate}
                    onChange={(e) => setTrainingForm({ ...trainingForm, certificate: e.target.value })}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                <Button
                  type="button"
                  onClick={handleAddTraining}
                  className="w-full bg-primary hover:bg-primary/90 text-white gap-2 text-sm py-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Training
                </Button>
              </div>

              {formData.training.length > 0 && (
                <div className="space-y-2 sm:space-y-3">
                  {formData.training.map((train) => (
                    <div
                      key={train.id}
                      className="bg-white p-3 sm:p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm sm:text-base text-foreground truncate">{train.name}</h4>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">{train.institution}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Date: {train.date} | Certificate: {train.certificate}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveTraining(train.id)}
                          className="p-1 hover:bg-red-100 rounded transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Document Upload Section */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-primary/20">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-base sm:text-lg font-bold text-primary">Documents</h3>
              </div>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">Profile Image *</label>
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-3 sm:p-4 text-center hover:border-primary/60 transition-colors cursor-pointer">
                    <input
                      type="file"
                      onChange={(e) => setProfileImage(e.target.files?.[0] || null)}
                      accept=".jpg,.jpeg,.png"
                      className="hidden"
                      id="profile-upload"
                      required
                    />
                    <label htmlFor="profile-upload" className="cursor-pointer">
                      <Upload className="w-5 sm:w-6 h-5 sm:h-6 text-primary/60 mx-auto mb-1" />
                      <p className="text-xs font-semibold text-foreground truncate">
                        {profileImage ? profileImage.name : "Upload profile"}
                      </p>
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs sm:text-sm font-semibold text-foreground">CV/Resume *</label>
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-3 sm:p-4 text-center hover:border-primary/60 transition-colors cursor-pointer">
                    <input
                      type="file"
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      id="cv-upload"
                      required
                    />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <Upload className="w-5 sm:w-6 h-5 sm:h-6 text-primary/60 mx-auto mb-1" />
                      <p className="text-xs font-semibold text-foreground truncate">
                        {cvFile ? cvFile.name : "Upload CV"}
                      </p>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 justify-end pt-4 sm:pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="px-4 sm:px-6 py-2 sm:py-2.5 bg-transparent text-sm"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-white px-4 sm:px-6 py-2 sm:py-2.5 text-sm"
              >
                Add Applicant
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
