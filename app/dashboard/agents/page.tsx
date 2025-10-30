"use client"

import { useState } from "react"
import { PermissionGuard } from "@/components/permission-guard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Plus, Mail, Phone, MapPin, Eye, Search, X, Filter } from "lucide-react"
import { AgentProfileModal } from "@/components/agent-profile-modal"
import { AddAgentModal } from "@/components/add-agent-modal"
import { mockAgents } from "@/lib/mock-data"
import type { Agent } from "@/lib/types"

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents)
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const [filters, setFilters] = useState({
    status: "all",
    verificationStatus: "all",
    userType: "all",
    location: "",
  })

  const handleViewAgent = (agent: Agent) => {
    setSelectedAgent(agent)
    setIsDetailsOpen(true)
  }

  const handleAddAgent = (newAgent: Omit<Agent, "id" | "createdAt" | "placements">) => {
    const agent: Agent = {
      ...newAgent,
      id: `agent-${Date.now()}`,
      createdAt: new Date().toISOString(),
      placements: 0,
    }
    setAgents([...agents, agent])
    setIsAddOpen(false)
  }

  const filteredAgents = agents.filter((agent) => {
    const query = searchQuery.toLowerCase()
    const matchesSearch =
      agent.name.toLowerCase().includes(query) ||
      agent.email.toLowerCase().includes(query) ||
      agent.phone.includes(query) ||
      agent.location.toLowerCase().includes(query)

    const matchesStatus = filters.status === "all" || agent.status === filters.status
    const matchesVerification =
      filters.verificationStatus === "all" || agent.verificationStatus === filters.verificationStatus
    const matchesUserType = filters.userType === "all" || agent.userType === filters.userType
    const matchesLocation = !filters.location || agent.location.toLowerCase().includes(filters.location.toLowerCase())

    return matchesSearch && matchesStatus && matchesVerification && matchesUserType && matchesLocation
  })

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
    <PermissionGuard resource="agents" action="view">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Agents</h1>
            <p className="text-muted-foreground mt-2">Manage and monitor your recruitment agents</p>
          </div>
          <Button onClick={() => setIsAddOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Agent
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search agents by name, email, phone, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </Button>
              </div>

              {showFilters && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Status</label>
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Verification</label>
                    <select
                      value={filters.verificationStatus}
                      onChange={(e) => setFilters({ ...filters, verificationStatus: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="all">All</option>
                      <option value="verified">Verified</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">User Type</label>
                    <select
                      value={filters.userType}
                      onChange={(e) => setFilters({ ...filters, userType: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="all">All Types</option>
                      <option value="permanent">Permanent</option>
                      <option value="temporary">Temporary</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Location</label>
                    <input
                      type="text"
                      placeholder="Filter by location..."
                      value={filters.location}
                      onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              )}

              {searchQuery && (
                <p className="text-sm text-slate-600">
                  Found <span className="font-semibold text-primary">{filteredAgents.length}</span> agent
                  {filteredAgents.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Agents Grid */}
        <div>
          {filteredAgents.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredAgents.map((agent) => (
                <Card
                  key={agent.id}
                  className="border-slate-200 hover:shadow-xl transition-all duration-300 hover:border-primary/40 overflow-hidden group"
                >
                  <CardHeader className="pb-4 bg-white group-hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1">
                        <Avatar className="w-12 h-12 border-2 border-primary/20">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-white font-bold">
                            {getInitials(agent.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base truncate">{agent.name}</CardTitle>
                          <p className="text-xs text-slate-500 mt-1">{agent.location}</p>
                        </div>
                      </div>
                      <Badge
                        className={`${getVerificationColor(agent.verificationStatus)} border font-semibold text-xs`}
                      >
                        {agent.verificationStatus === "verified" && "✓"}
                        {agent.verificationStatus === "pending" && "⏳"}
                        {agent.verificationStatus === "rejected" && "✗"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Contact Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors">
                        <Mail className="w-4 h-4 text-primary/60 flex-shrink-0" />
                        <span className="truncate">{agent.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors">
                        <Phone className="w-4 h-4 text-primary/60 flex-shrink-0" />
                        <span>{agent.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <MapPin className="w-4 h-4 text-primary/60 flex-shrink-0" />
                        <span>{agent.joiningDate}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                      <div className="text-center p-2 bg-slate-50 rounded-lg hover:bg-primary/5 transition-colors">
                        <p className="text-xs text-slate-600 font-medium">Type</p>
                        <p className="text-xs font-bold text-slate-700 mt-1 uppercase">
                          {agent.userType === "permanent" ? "Perm" : "Temp"}
                        </p>
                      </div>
                      <div className="text-center p-2 bg-slate-50 rounded-lg hover:bg-primary/5 transition-colors">
                        <p className="text-xs text-slate-600 font-medium">Status</p>
                        <Badge className="mt-1 text-xs" variant={agent.status === "active" ? "default" : "secondary"}>
                          {agent.status === "active" ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      onClick={() => handleViewAgent(agent)}
                      className="w-full gap-2 bg-primary hover:bg-primary/90 text-white mt-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Profile
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-slate-200">
              <CardContent className="pt-12 pb-12 text-center">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 font-medium">No agents found</p>
                <p className="text-slate-500 text-sm mt-1">Try adjusting your search or filter criteria</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Modals */}
      <AgentProfileModal agent={selectedAgent} isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} />
      <AddAgentModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onSubmit={handleAddAgent} />
    </PermissionGuard>
  )
}
