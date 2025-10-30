"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { AuthContextType, User, Agency, Permission, UserPermission } from "@/lib/types"
import { mockPermissions, runtimeStore } from "@/lib/mock-data"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [agency, setAgency] = useState<Agency | null>(null)
  const [userPermissions, setUserPermissions] = useState<UserPermission[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)

      // Load agency
      const userAgency = runtimeStore.agencies.find((a) => a.id === parsedUser.agencyId)
      if (userAgency) {
        setAgency(userAgency)
      }

      // Load user permissions
      const permissions = runtimeStore.userPermissions.filter((p) => p.userId === parsedUser.id)
      setUserPermissions(permissions)
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const foundUser = runtimeStore.users.find((u) => u.email === email)

    if (!foundUser) {
      return { success: false, error: "Invalid email or password" }
    }

    // In a real app, you'd verify the password here
    // For demo purposes, any password works

    setUser(foundUser)
    localStorage.setItem("currentUser", JSON.stringify(foundUser))

    // Load agency
    const userAgency = runtimeStore.agencies.find((a) => a.id === foundUser.agencyId)
    if (userAgency) {
      setAgency(userAgency)
    }

    // Load user permissions
    const permissions = runtimeStore.userPermissions.filter((p) => p.userId === foundUser.id)
    setUserPermissions(permissions)

    return { success: true }
  }

  const signup = async (
    email: string,
    password: string,
    name: string,
    agencyName: string,
    additionalData?: {
      firstName?: string
      lastName?: string
      phoneNumber?: string
      country?: string
    },
  ): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Check if user already exists
    const existingUser = runtimeStore.users.find((u) => u.email === email)
    if (existingUser) {
      return { success: false, error: "Email already registered" }
    }

    // Create new agency
    const newAgency: Agency = {
      id: `agency-${Date.now()}`,
      name: agencyName,
      createdAt: new Date().toISOString(),
    }
    runtimeStore.agencies.push(newAgency)

    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      firstName: additionalData?.firstName,
      lastName: additionalData?.lastName,
      phoneNumber: additionalData?.phoneNumber,
      country: additionalData?.country,
      roleId: "role-admin",
      agencyId: newAgency.id,
      createdAt: new Date().toISOString(),
    }
    runtimeStore.users.push(newUser)

    // Grant all permissions to the new admin
    const newUserPermissions: UserPermission[] = mockPermissions.map((perm) => ({
      userId: newUser.id,
      permissionId: perm.id,
      granted: true,
    }))
    runtimeStore.userPermissions.push(...newUserPermissions)

    setUser(newUser)
    setAgency(newAgency)
    setUserPermissions(newUserPermissions)
    localStorage.setItem("currentUser", JSON.stringify(newUser))

    return { success: true }
  }

  const logout = () => {
    setUser(null)
    setAgency(null)
    setUserPermissions([])
    localStorage.removeItem("currentUser")
  }

  const hasPermission = (resource: string, action: Permission["action"]): boolean => {
    if (!user) return false

    // Admins have all permissions
    if (user.roleId === "role-admin") return true

    // Check specific permission
    const permission = mockPermissions.find((p) => p.resource === resource && p.action === action)

    if (!permission) return false

    const userPerm = userPermissions.find((up) => up.permissionId === permission.id && up.granted)

    return !!userPerm
  }

  const isAdmin = (): boolean => {
    return user?.roleId === "role-admin"
  }

  if (isLoading) {
    return null // Or a loading spinner
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        agency,
        permissions: mockPermissions,
        userPermissions,
        login,
        signup,
        logout,
        hasPermission,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
