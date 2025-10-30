"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  bgColor?: string
  iconColor?: string
}

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  bgColor = "bg-blue-50",
  iconColor = "text-blue-600",
}: MetricCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className={`${bgColor} pb-3`}>
        <div className="flex items-start justify-between">
          <CardTitle className="text-sm font-medium text-gray-700">{title}</CardTitle>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-2">
          <div className="text-3xl font-bold text-gray-900">{value}</div>
          {description && <p className="text-xs text-gray-500">{description}</p>}
          {trend && (
            <div className={`text-xs font-medium ${trend.isPositive ? "text-green-600" : "text-red-600"}`}>
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}% from last month
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
