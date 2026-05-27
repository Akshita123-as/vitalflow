"use client"

import { Activity, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useMonitoringStore } from "@/lib/store"

export function StatsOverview() {
  const { beds } = useMonitoringStore()

  const stats = {
    total: beds.length,
    safe: beds.filter((b) => b.status === "safe").length,
    warning: beds.filter((b) => b.status === "warning").length,
    critical: beds.filter((b) => b.status === "critical").length,
  }

  const statItems = [
    {
      label: "Total Active",
      value: stats.total,
      icon: Activity,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Normal",
      value: stats.safe,
      icon: CheckCircle,
      color: "text-status-safe",
      bgColor: "bg-status-safe/10",
    },
    {
      label: "Warning",
      value: stats.warning,
      icon: Clock,
      color: "text-status-warning",
      bgColor: "bg-status-warning/10",
    },
    {
      label: "Critical",
      value: stats.critical,
      icon: AlertTriangle,
      color: "text-status-critical",
      bgColor: "bg-status-critical/10",
    },
  ]

  if (beds.length === 0) return null

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
      {statItems.map((item) => (
        <Card key={item.label} className="p-4 bg-card border-border">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${item.bgColor}`}>
              <item.icon className={`w-5 h-5 ${item.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
