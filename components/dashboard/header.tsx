"use client"

import { Activity, LogOut, Bell } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useMonitoringStore } from "@/lib/store"

export function DashboardHeader() {
  const router = useRouter()
  const { beds } = useMonitoringStore()
  
  const alarmingBeds = beds.filter((bed) => bed.isAlarming)
  const hasAlarms = alarmingBeds.length > 0

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary rounded-xl shadow-sm">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground tracking-tight">VitalFlow</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                IV Fluid Monitoring System
              </p>
            </div>
          </div>

          {/* Status and Actions */}
          <div className="flex items-center gap-3">
            {/* Active Beds Count */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg">
              <span className="text-sm text-muted-foreground">Active Beds:</span>
              <span className="text-sm font-semibold text-foreground">{beds.length}</span>
            </div>

            {/* Alert Indicator */}
            {hasAlarms && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-status-critical/10 border border-status-critical/20 rounded-lg animate-pulse">
                <Bell className="w-4 h-4 text-status-critical" />
                <span className="text-sm font-medium text-status-critical">
                  {alarmingBeds.length} Alert{alarmingBeds.length > 1 ? "s" : ""}
                </span>
              </div>
            )}

            {/* Logout */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
