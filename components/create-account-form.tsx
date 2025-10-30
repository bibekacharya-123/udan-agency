"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { mockRoles, runtimeStore } from "@/lib/mock-data"
import type { User, UserPermission } from "@/lib/types"
import { UserPlus, Trash2, AlertCircle, CheckCircle } from "lucide-react"
import { PermissionCustomizer } from "./permission-customizer"

const MAX_USERS = 5

export function CreateAccountForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    roleId: "",
  })
  const [customPermissions, setCustomPermissions] = useState<UserPermission[]>([])
  const [createdAccounts, setCreatedAccounts] = useState<User[]>([])
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRoleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, roleId: value }))
    setCustomPermissions([])
  }

  const validateForm = () => {
    if (createdAccounts.length >= MAX_USERS) {
      setMessage({ type: "error", text: `Maximum ${MAX_USERS} users allowed` })
      return false
    }
    if (!formData.name.trim()) {
      setMessage({ type: "error", text: "Name is required" })
      return false
    }
    if (!formData.email.trim()) {
      setMessage({ type: "error", text: "Email is required" })
      return false
    }
    if (!formData.email.includes("@")) {
      setMessage({ type: "error", text: "Please enter a valid email" })
      return false
    }
    if (!formData.roleId) {
      setMessage({ type: "error", text: "Please select a role" })
      return false
    }
    // Check if email already exists
    if (runtimeStore.users.some((u) => u.email === formData.email)) {
      setMessage({ type: "error", text: "Email already exists" })
      return false
    }
    return true
  }

  const handleCreateAccount = async () => {
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const newUser: User = {
        id: `user-${Date.now()}`,
        email: formData.email,
        name: formData.name,
        roleId: formData.roleId,
        agencyId: "agency-1",
        createdAt: new Date().toISOString(),
      }

      // Add to runtime store
      runtimeStore.users.push(newUser)

      if (customPermissions.length > 0) {
        const permissionsWithUserId = customPermissions.map((p) => ({
          ...p,
          userId: newUser.id,
        }))
        runtimeStore.userPermissions.push(...permissionsWithUserId)
      } else {
        // If no custom permissions, inherit from role
        const rolePermissions = runtimeStore.userPermissions.filter((p) => {
          const roleUser = runtimeStore.users.find((u) => u.id === "user-1") // admin user
          return p.userId === "user-1"
        })

        rolePermissions.forEach((perm) => {
          runtimeStore.userPermissions.push({
            userId: newUser.id,
            permissionId: perm.permissionId,
            granted: perm.granted,
          })
        })
      }

      setCreatedAccounts((prev) => [...prev, newUser])
      setMessage({ type: "success", text: `Account created successfully for ${formData.name}` })
      setFormData({ name: "", email: "", roleId: "" })
      setCustomPermissions([])

      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000)
    } catch (error) {
      setMessage({ type: "error", text: "Failed to create account. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteAccount = (userId: string) => {
    // Remove from runtime store
    runtimeStore.users = runtimeStore.users.filter((u) => u.id !== userId)
    runtimeStore.userPermissions = runtimeStore.userPermissions.filter((p) => p.userId !== userId)

    // Remove from created accounts
    setCreatedAccounts((prev) => prev.filter((u) => u.id !== userId))
    setMessage({ type: "success", text: "Account deleted successfully" })
    setTimeout(() => setMessage(null), 3000)
  }

  const getRoleName = (roleId: string) => {
    return mockRoles.find((r) => r.id === roleId)?.name || "Unknown"
  }

  const isUserLimitReached = createdAccounts.length >= MAX_USERS

  return (
    <div className="space-y-6">
      {/* Create Account Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Create New Account
            </span>
            <span className="text-sm font-normal text-muted-foreground">
              {createdAccounts.length} / {MAX_USERS}
            </span>
          </CardTitle>
          <CardDescription>
            Add new team members to access the dashboard with specific roles and permissions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {isUserLimitReached && (
            <Alert variant="destructive">
              <AlertCircle className="w-4 h-4" />
              <AlertDescription>
                Maximum {MAX_USERS} users allowed. Delete an account to create a new one.
              </AlertDescription>
            </Alert>
          )}

          {message && (
            <Alert variant={message.type === "error" ? "destructive" : "default"}>
              <div className="flex items-center gap-2">
                {message.type === "error" ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                <AlertDescription>{message.text}</AlertDescription>
              </div>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleInputChange}
                disabled={isUserLimitReached}
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleInputChange}
                disabled={isUserLimitReached}
              />
            </div>

            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={formData.roleId} onValueChange={handleRoleChange} disabled={isUserLimitReached}>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {mockRoles.map((role) => (
                    <SelectItem key={role.id} value={role.id}>
                      <div className="flex items-center gap-2">
                        <span>{role.name}</span>
                        <span className="text-muted-foreground text-xs">({role.description})</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {formData.roleId && !isUserLimitReached && (
            <PermissionCustomizer roleId={formData.roleId} onPermissionsChange={setCustomPermissions} />
          )}

          {/* Create Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleCreateAccount}
              disabled={isSubmitting || isUserLimitReached}
              className="w-full md:w-auto"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {isSubmitting ? "Creating..." : "Create Account"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Created Accounts List */}
      {createdAccounts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Created Accounts ({createdAccounts.length})</CardTitle>
            <CardDescription>Manage accounts created in this session</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {createdAccounts.map((account) => (
                    <TableRow key={account.id}>
                      <TableCell className="font-medium">{account.name}</TableCell>
                      <TableCell>{account.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{getRoleName(account.roleId)}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(account.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteAccount(account.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
