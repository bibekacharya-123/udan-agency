"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import {
  LayoutDashboard,
  Briefcase,
  Users,
  UserCheck,
  BarChart3,
  Settings,
  Shield,
  FileText,
  UserIcon,
} from "lucide-react"

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    resource: "dashboard",
    action: "view" as const,
  },
  {
    title: "Jobs",
    href: "/dashboard/jobs",
    icon: Briefcase,
    resource: "jobs",
    action: "view" as const,
  },
  {
    title: "Agents",
    href: "/dashboard/agents",
    icon: Users,
    resource: "agents",
    action: "view" as const,
  },
  {
    title: "Applicants",
    href: "/dashboard/applicants",
    icon: UserCheck,
    resource: "applicants",
    action: "view" as const,
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
    resource: "reports",
    action: "view" as const,
  },
  {
    title: "Documents",
    href: "/dashboard/documents",
    icon: FileText,
    resource: "documents",
    action: "view" as const,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    resource: "settings",
    action: "view" as const,
  },
]

const adminNavItems = [
  {
    title: "Permissions",
    href: "/dashboard/permissions",
    icon: Shield,
    adminOnly: true,
  },
]

const profileNavItem = {
  title: "Profile",
  href: "/dashboard/profile",
  icon: UserIcon,
  resource: "profile",
  action: "view" as const,
}

export function DashboardNav() {
  const pathname = usePathname()
  const { hasPermission, isAdmin } = useAuth()

  return (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const hasAccess = hasPermission(item.resource, item.action)
        if (!hasAccess) return null

        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <Icon className="w-4 h-4" />
            {item.title}
          </Link>
        )
      })}

      <div className="pt-4 pb-2">
        <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Account</p>
      </div>
      <Link
        href={profileNavItem.href}
        className={cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
          pathname === profileNavItem.href
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground",
        )}
      >
        <UserIcon className="w-4 h-4" />
        {profileNavItem.title}
      </Link>

      {isAdmin() && (
        <>
          <div className="pt-4 pb-2">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Admin</p>
          </div>
          {adminNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <Icon className="w-4 h-4" />
                {item.title}
              </Link>
            )
          })}
        </>
      )}
    </nav>
  )
}
