"use client"

import { Camera, PenLine } from "lucide-react"
import { cn } from "@/lib/utils"
import { useMonitoringStore } from "@/lib/store"
import type { MonitoringMethod } from "@/lib/types"

export function ModeSelector() {
  const { activeMode, setActiveMode } = useMonitoringStore()

  const modes: { id: MonitoringMethod; label: string; icon: React.ReactNode; description: string }[] = [
    {
      id: "ai-camera",
      label: "Use AI Camera",
      icon: <Camera className="w-5 h-5" />,
      description: "Auto-detect fluid levels",
    },
    {
      id: "manual",
      label: "Manual Entry",
      icon: <PenLine className="w-5 h-5" />,
      description: "Enter values manually",
    },
  ]

  return (
    <div className="mb-6">
      <h2 className="text-sm font-medium text-muted-foreground mb-3">
        Select Monitoring Mode
      </h2>
      <div className="grid grid-cols-2 gap-4 max-w-lg">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => setActiveMode(mode.id)}
            className={cn(
              "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200",
              activeMode === mode.id
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card hover:border-primary/50 hover:bg-muted/50"
            )}
          >
            <div
              className={cn(
                "p-3 rounded-lg transition-colors",
                activeMode === mode.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {mode.icon}
            </div>
            <div className="text-center">
              <p
                className={cn(
                  "font-medium text-sm",
                  activeMode === mode.id ? "text-primary" : "text-foreground"
                )}
              >
                {mode.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {mode.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
