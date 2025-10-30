import { mockApplicants, mockAgents, mockJobs } from "./mock-data"

export interface ReportData {
  totalApplicants: number
  totalAgents: number
  candidatesDeployed: number
  totalJobsPosted: number
  generatedDate: string
}

export function getReportData(): ReportData {
  const totalApplicants = mockApplicants.length
  const totalAgents = mockAgents.length
  const candidatesDeployed = mockApplicants.filter((a) => a.status === "deployed").length
  const totalJobsPosted = mockJobs.filter((j) => j.status !== "draft").length

  return {
    totalApplicants,
    totalAgents,
    candidatesDeployed,
    totalJobsPosted,
    generatedDate: new Date().toLocaleDateString(),
  }
}

export function exportToExcel(reportData: ReportData) {
  // Create CSV content (Excel compatible)
  const csvContent = [
    ["UDAAN NEPAL - Agency Report"],
    ["Generated Date", reportData.generatedDate],
    [],
    ["Metric", "Value"],
    ["Total Applicants", reportData.totalApplicants],
    ["Number of Agents", reportData.totalAgents],
    ["Candidates Deployed", reportData.candidatesDeployed],
    ["Jobs Posted", reportData.totalJobsPosted],
    [],
    ["Applicants Details"],
    ["Name", "Position", "Status", "Company", "Email"],
    ...mockApplicants.map((a) => [a.name, a.position, a.status, a.company, a.email]),
    [],
    ["Agents Details"],
    ["Name", "Email", "Phone", "Status"],
    ...mockAgents.map((a) => [a.name, a.email, a.phone, a.status]),
    [],
    ["Jobs Details"],
    ["Title", "Company", "Status", "Posted Date"],
    ...mockJobs.map((j) => [j.title, j.company, j.status, j.postedDate]),
  ]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", `agency-report-${new Date().getTime()}.csv`)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function exportToWord(reportData: ReportData) {
  // Create HTML content for Word
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { color: #8B3A3A; text-align: center; }
        h2 { color: #8B3A3A; margin-top: 20px; border-bottom: 2px solid #8B3A3A; padding-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        th { background-color: #8B3A3A; color: white; padding: 10px; text-align: left; }
        td { padding: 8px; border-bottom: 1px solid #ddd; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .metric-box { display: inline-block; margin: 10px; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
        .metric-value { font-size: 24px; font-weight: bold; color: #8B3A3A; }
        .metric-label { font-size: 14px; color: #666; }
      </style>
    </head>
    <body>
      <h1>UDAAN NEPAL - Agency Report</h1>
      <p><strong>Generated Date:</strong> ${reportData.generatedDate}</p>
      
      <h2>Key Metrics</h2>
      <div class="metric-box">
        <div class="metric-value">${reportData.totalApplicants}</div>
        <div class="metric-label">Total Applicants</div>
      </div>
      <div class="metric-box">
        <div class="metric-value">${reportData.totalAgents}</div>
        <div class="metric-label">Number of Agents</div>
      </div>
      <div class="metric-box">
        <div class="metric-value">${reportData.candidatesDeployed}</div>
        <div class="metric-label">Candidates Deployed</div>
      </div>
      <div class="metric-box">
        <div class="metric-value">${reportData.totalJobsPosted}</div>
        <div class="metric-label">Jobs Posted</div>
      </div>

      <h2>Applicants Details</h2>
      <table>
        <tr>
          <th>Name</th>
          <th>Position</th>
          <th>Status</th>
          <th>Company</th>
          <th>Email</th>
        </tr>
        ${mockApplicants
          .map(
            (a) => `
          <tr>
            <td>${a.name}</td>
            <td>${a.position}</td>
            <td>${a.status}</td>
            <td>${a.company}</td>
            <td>${a.email}</td>
          </tr>
        `,
          )
          .join("")}
      </table>

      <h2>Agents Details</h2>
      <table>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Status</th>
        </tr>
        ${mockAgents
          .map(
            (a) => `
          <tr>
            <td>${a.name}</td>
            <td>${a.email}</td>
            <td>${a.phone}</td>
            <td>${a.status}</td>
          </tr>
        `,
          )
          .join("")}
      </table>

      <h2>Jobs Details</h2>
      <table>
        <tr>
          <th>Title</th>
          <th>Company</th>
          <th>Status</th>
          <th>Posted Date</th>
        </tr>
        ${mockJobs
          .map(
            (j) => `
          <tr>
            <td>${j.title}</td>
            <td>${j.company}</td>
            <td>${j.status}</td>
            <td>${j.postedDate}</td>
          </tr>
        `,
          )
          .join("")}
      </table>
    </body>
    </html>
  `

  const blob = new Blob([htmlContent], { type: "application/msword" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", `agency-report-${new Date().getTime()}.doc`)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
