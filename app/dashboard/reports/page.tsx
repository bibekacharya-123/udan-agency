"use client"

import { useState } from "react"
import { PermissionGuard } from "@/components/permission-guard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileSpreadsheet, Filter } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { mockApplicants, mockAgents, mockJobs } from "@/lib/mock-data"
import { exportToExcel, getReportData } from "@/lib/export-utils"

// Chart data for trends
const chartData = [
  { date: "Jan 1", applicants: 45, jobs: 12, agents: 8 },
  { date: "Jan 5", applicants: 52, jobs: 14, agents: 9 },
  { date: "Jan 10", applicants: 58, jobs: 15, agents: 10 },
  { date: "Jan 15", applicants: 65, jobs: 16, agents: 11 },
  { date: "Jan 20", applicants: 72, jobs: 18, agents: 12 },
  { date: "Jan 25", applicants: 78, jobs: 19, agents: 13 },
  { date: "Jan 30", applicants: 85, jobs: 21, agents: 14 },
]

export default function ReportsAnalyticsPage() {
  const [isExporting, setIsExporting] = useState(false)
  const [timePeriod, setTimePeriod] = useState("monthly")

  const totalApplicants = mockApplicants.length
  const totalAgents = mockAgents.length
  const candidatesDeployed = mockApplicants.filter((a) => a.status === "hired").length
  const totalJobsPosted = mockJobs.filter((j) => j.status !== "draft").length

  // Calculate percentage changes (mock data)
  const applicantChange = 12.5
  const agentChange = 5.2
  const deployedChange = 8.3
  const jobsChange = -2.15

  const handleExportExcel = () => {
    setIsExporting(true)
    try {
      const reportData = getReportData()
      exportToExcel(reportData)
    } finally {
      setIsExporting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hired":
        return "bg-green-100 text-green-800"
      case "active":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "verified":
        return "bg-green-100 text-green-800"
      case "unverified":
        return "bg-gray-100 text-gray-800"
      case "interviewed":
        return "bg-purple-100 text-purple-800"
      case "shortlisted":
        return "bg-blue-100 text-blue-800"
      case "applied":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <PermissionGuard resource="reports" action="view">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Reports & Analytics</h1>
            <p className="text-muted-foreground mt-2">View detailed agency performance metrics and reports</p>
          </div>
          <Button onClick={handleExportExcel} disabled={isExporting} variant="outline" size="sm">
            <FileSpreadsheet className="w-4 h-4 mr-2" />
            {isExporting ? "Exporting..." : "Export to Excel"}
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Total Applicants</p>
                <p className="text-3xl font-bold text-gray-900">{totalApplicants}</p>
                <p className={`text-sm font-medium ${applicantChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {applicantChange >= 0 ? "+" : ""}
                  {applicantChange.toFixed(2)}% from last 30 days
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Number of Agents</p>
                <p className="text-3xl font-bold text-gray-900">{totalAgents}</p>
                <p className={`text-sm font-medium ${agentChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {agentChange >= 0 ? "+" : ""}
                  {agentChange.toFixed(2)}% from last 30 days
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Candidates Deployed</p>
                <p className="text-3xl font-bold text-gray-900">{candidatesDeployed}</p>
                <p className={`text-sm font-medium ${deployedChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {deployedChange >= 0 ? "+" : ""}
                  {deployedChange.toFixed(2)}% from last 30 days
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Jobs Posted</p>
                <p className="text-3xl font-bold text-gray-900">{totalJobsPosted}</p>
                <p className={`text-sm font-medium ${jobsChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {jobsChange >= 0 ? "+" : ""}
                  {jobsChange.toFixed(2)}% from last 30 days
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle>Generation Report ({totalApplicants + totalAgents + totalJobsPosted})</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Comprehensive report on applicants, agents, and jobs.
              </p>
            </div>
            <div className="flex gap-2">
              <Select value={timePeriod} onValueChange={setTimePeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value) => value}
                />
                <Line type="monotone" dataKey="applicants" stroke="#6366f1" strokeWidth={2} dot={false} />
                <Line
                  type="monotone"
                  dataKey="jobs"
                  stroke="#a78bfa"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Tabs defaultValue="jobs" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="jobs">Jobs Report</TabsTrigger>
            <TabsTrigger value="applicants">Applicants Report</TabsTrigger>
            <TabsTrigger value="agents">Agents Report</TabsTrigger>
          </TabsList>

          {/* Jobs Report Tab */}
          <TabsContent value="jobs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Jobs Detailed Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Job Title</TableHead>
                        <TableHead>Position</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Posted Date</TableHead>
                        <TableHead className="text-right">Applications</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockJobs.map((job) => {
                        const jobApplications = mockApplicants.filter((a) => a.jobId === job.id).length
                        return (
                          <TableRow key={job.id}>
                            <TableCell className="font-medium">{job.position}</TableCell>
                            <TableCell>{job.position}</TableCell>
                            <TableCell className="text-sm">{job.country}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {new Date(job.posted).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right font-medium">{jobApplications}</TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applicants Report Tab */}
          <TabsContent value="applicants" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Applicants Detailed Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Position Applied</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Education</TableHead>
                        <TableHead>Applied Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockApplicants.map((applicant) => {
                        const job = mockJobs.find((j) => j.id === applicant.jobId)
                        return (
                          <TableRow key={applicant.id}>
                            <TableCell className="font-medium">{applicant.fullName}</TableCell>
                            <TableCell>{job?.position || "N/A"}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(applicant.status)}>{applicant.status}</Badge>
                            </TableCell>
                            <TableCell className="text-sm">{applicant.educationalLevel}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {new Date(applicant.appliedDate).toLocaleDateString()}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agents Report Tab */}
          <TabsContent value="agents" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Agents Detailed Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Agent Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Verification</TableHead>
                        <TableHead className="text-right">Placements</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockAgents.map((agent) => {
                        const placements = mockApplicants.filter((a) => a.status === "hired").length
                        return (
                          <TableRow key={agent.id}>
                            <TableCell className="font-medium">{agent.name}</TableCell>
                            <TableCell className="text-sm">{agent.email}</TableCell>
                            <TableCell className="text-sm">{agent.location}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(agent.status)}>{agent.status}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(agent.verificationStatus)}>
                                {agent.verificationStatus}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium">{placements}</TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PermissionGuard>
  )
}
