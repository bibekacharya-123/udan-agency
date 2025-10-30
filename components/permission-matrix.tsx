"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/contexts/auth-context"
import { mockRoles, runtimeStore } from "@/lib/mock-data"
import type { Permission, UserPermission } from "@/lib/types"
import { Search, Save, Shield } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function PermissionMatrix() {
  const { permissions, user: currentUser } = useAuth()
  const [selectedUserId, setSelectedUserId] = useState<string>("")
  const [searchQuery, setSearchQuery] = useState("")
  const [userPermissions, setUserPermissions] = useState<UserPermission[]>([])
  const [hasChanges, setHasChanges] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")

  // Get all users except current user
  const users = runtimeStore.users.filter((u) => u.id !== currentUser?.id)

  // Get selected user details
  const selectedUser = users.find((u) => u.id === selectedUserId)
  const selectedUserRole = mockRoles.find((r) => r.id === selectedUser?.roleId)

  // Load user permissions when user is selected
  const loadUserPermissions = (userId: string) => {
    const perms = runtimeStore.userPermissions.filter((p) => p.userId === userId)
    setUserPermissions(perms)
    setHasChanges(false)
    setSaveMessage("")
  }

  const handleUserSelect = (userId: string) => {
    setSelectedUserId(userId)
    loadUserPermissions(userId)
  }

  const handlePermissionToggle = (permissionId: string, granted: boolean) => {
    setUserPermissions((prev) => {
      const existing = prev.find((p) => p.permissionId === permissionId)
      if (existing) {
        return prev.map((p) => (p.permissionId === permissionId ? { ...p, granted } : p))
      } else {
        return [...prev, { userId: selectedUserId, permissionId, granted }]
      }
    })
    setHasChanges(true)
    setSaveMessage("")
  }

  const handleSave = () => {
    // Update runtime store
    runtimeStore.userPermissions = runtimeStore.userPermissions.filter((p) => p.userId !== selectedUserId)
    runtimeStore.userPermissions.push(...userPermissions)
    setHasChanges(false)
    setSaveMessage("Permissions saved successfully!")
    setTimeout(() => setSaveMessage(""), 3000)
  }

  // Group permissions by resource
  const groupedPermissions = permissions.reduce(
    (acc, perm) => {
      if (!acc[perm.resource]) {
        acc[perm.resource] = []
      }
      acc[perm.resource].push(perm)
      return acc
    },
    {} as Record<string, Permission[]>,
  )

  // Filter permissions based on search
  const filteredResources = Object.entries(groupedPermissions).filter(
    ([resource, perms]) =>
      resource.toLowerCase().includes(searchQuery.toLowerCase()) ||
      perms.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const isPermissionGranted = (permissionId: string): boolean => {
    const perm = userPermissions.find((p) => p.permissionId === permissionId)
    return perm?.granted ?? false
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Permission Management
          </CardTitle>
          <CardDescription>Assign individual permissions to users for granular access control</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* User Selection */}
          <div className="space-y-2">
            <Label htmlFor="user-select">Select User</Label>
            <Select value={selectedUserId} onValueChange={handleUserSelect}>
              <SelectTrigger id="user-select">
                <SelectValue placeholder="Choose a user to manage permissions" />
              </SelectTrigger>
              <SelectContent>
                {users.map((user) => {
                  const role = mockRoles.find((r) => r.id === user.roleId)
                  return (
                    <SelectItem key={user.id} value={user.id}>
                      <div className="flex items-center gap-2">
                        <span>{user.name}</span>
                        <span className="text-muted-foreground text-sm">({user.email})</span>
                        {role && (
                          <Badge variant="secondary" className="ml-2">
                            {role.name}
                          </Badge>
                        )}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          {selectedUser && (
            <>
              {/* User Info */}
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium">{selectedUser.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                </div>
                {selectedUserRole && (
                  <Badge variant="outline" className="text-sm">
                    {selectedUserRole.name}
                  </Badge>
                )}
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search permissions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Save Alert */}
              {saveMessage && (
                <Alert>
                  <AlertDescription>{saveMessage}</AlertDescription>
                </Alert>
              )}

              {/* Permissions Table */}
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Resource</TableHead>
                      <TableHead>Permission</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Access</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredResources.map(([resource, perms]) =>
                      perms.map((perm, index) => (
                        <TableRow key={perm.id}>
                          {index === 0 && (
                            <TableCell rowSpan={perms.length} className="font-medium capitalize align-top">
                              {resource}
                            </TableCell>
                          )}
                          <TableCell>
                            <Badge variant="outline">{perm.action}</Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{perm.description}</TableCell>
                          <TableCell className="text-right">
                            <Switch
                              checked={isPermissionGranted(perm.id)}
                              onCheckedChange={(checked) => handlePermissionToggle(perm.id, checked)}
                            />
                          </TableCell>
                        </TableRow>
                      )),
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Save Button */}
              <div className="flex justify-end">
                <Button onClick={handleSave} disabled={!hasChanges}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </>
          )}

          {!selectedUser && (
            <div className="text-center py-12 text-muted-foreground">
              <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select a user to manage their permissions</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
