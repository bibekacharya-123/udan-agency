"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import type { Permission } from "@/lib/types"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface PermissionGuardProps {
  children: React.ReactNode
  resource: string
  action: Permission["action"]
  fallback?: React.ReactNode
}

export function PermissionGuard({ children, resource, action, fallback }: PermissionGuardProps) {
  const { hasPermission } = useAuth()

  if (!hasPermission(resource, action)) {
    if (fallback) {
      return <>{fallback}</>
    }

    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Alert className="max-w-md">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription className="mt-2">
            You don't have permission to {action} {resource}. Please contact your administrator if you need access.
          </AlertDescription>
          <div className="mt-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          </div>
        </Alert>
      </div>
    )
  }

  return <>{children}</>
}
