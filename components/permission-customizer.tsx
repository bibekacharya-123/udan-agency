"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockRoles, mockPermissions } from "@/lib/mock-data"
import type { Permission, UserPermission } from "@/lib/types"
import { Search, Shield } from "lucide-react"

interface PermissionCustomizerProps {
  roleId: string
  onPermissionsChange: (permissions: UserPermission[]) => void
}

export function PermissionCustomizer({ roleId, onPermissionsChange }: PermissionCustomizerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [customPermissions, setCustomPermissions] = useState<UserPermission[]>([])

  const selectedRole = mockRoles.find((r) => r.id === roleId)

  const permissions = mockPermissions || []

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

  const handlePermissionToggle = (permissionId: string, granted: boolean) => {
    const updatedPermissions = customPermissions.filter((p) => p.permissionId !== permissionId)
    if (granted) {
      updatedPermissions.push({
        userId: "", // Will be set when account is created
        permissionId,
        granted: true,
      })
    }
    setCustomPermissions(updatedPermissions)
    onPermissionsChange(updatedPermissions)
  }

  const isPermissionGranted = (permissionId: string): boolean => {
    return customPermissions.some((p) => p.permissionId === permissionId && p.granted)
  }

  return (
    <Card className="border-amber-200 bg-amber-50/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Customize Permissions
        </CardTitle>
        <CardDescription>
          Set specific permissions for this user. They will inherit the {selectedRole?.name} role permissions by
          default.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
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

        {/* Permissions Table */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead>Permission</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Grant Access</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResources.length > 0 ? (
                filteredResources.map(([resource, perms]) =>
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
                      <TableCell className="text-sm text-muted-foreground">{perm.description}</TableCell>
                      <TableCell className="text-right">
                        <Switch
                          checked={isPermissionGranted(perm.id)}
                          onCheckedChange={(checked) => handlePermissionToggle(perm.id, checked)}
                        />
                      </TableCell>
                    </TableRow>
                  )),
                )
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No permissions found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <p className="text-xs text-muted-foreground">{customPermissions.length} custom permission(s) configured</p>
      </CardContent>
    </Card>
  )
}
