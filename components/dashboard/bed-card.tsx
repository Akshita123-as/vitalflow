"use client"

import { Camera, PenLine, X, Clock, Droplets, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useMonitoringStore } from "@/lib/store"
import { formatTimeRemaining } from "@/lib/types"
import type { BedMonitor } from "@/lib/types"

interface BedCardProps {
  bed: BedMonitor
}

export function BedCard({ bed }: BedCardProps) {
  const { removeBed, clearAlarm } = useMonitoringStore()

  const statusColors = {
    safe: {
      bg: "bg-status-safe",
      border: "border-status-safe/30",
      text: "text-status-safe",
      light: "bg-status-safe/10",
    },
    warning: {
      bg: "bg-status-warning",
      border: "border-status-warning/30",
      text: "text-status-warning",
      light: "bg-status-warning/10",
    },
    critical: {
      bg: "bg-status-critical",
      border: "border-status-critical/30",
      text: "text-status-critical",
      light: "bg-status-critical/10",
    },
  }

  const colors = statusColors[bed.status]

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all duration-300",
        bed.isAlarming && "animate-pulse-critical border-status-critical",
        !bed.isAlarming && `border-2 ${colors.border}`
      )}
    >
      {/* Critical Alert Banner */}
      {bed.isAlarming && (
        <div className="absolute top-0 left-0 right-0 bg-status-critical text-white px-3 py-1.5 flex items-center justify-between animate-flash">
          <div className="flex items-center gap-2 text-sm font-medium">
            <AlertTriangle className="w-4 h-4" />
            <span>Low Fluid Level!</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-white hover:bg-white/20"
            onClick={() => clearAlarm(bed.id)}
          >
            Dismiss
          </Button>
        </div>
      )}

      <div className={cn("p-4", bed.isAlarming && "pt-12")}>
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-foreground">{bed.bedNumber}</h3>
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                  bed.method === "ai-camera"
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {bed.method === "ai-camera" ? (
                  <Camera className="w-3 h-3" />
                ) : (
                  <PenLine className="w-3 h-3" />
                )}
                {bed.method === "ai-camera" ? "AI" : "Manual"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{bed.patientName}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => removeBed(bed.id)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Fluid Level Indicator */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Fluid Level</span>
            <span className={cn("text-lg font-bold", colors.text)}>
              {Math.round(bed.percentage)}%
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="relative h-4 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "absolute top-0 left-0 h-full rounded-full transition-all duration-500",
                colors.bg
              )}
              style={{ width: `${bed.percentage}%` }}
            />
            {/* Fluid effect lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Droplets className="w-3 h-3 text-white/60" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className={cn("p-2 rounded-lg", colors.light)}>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              <Clock className="w-3 h-3" />
              <span>Time Left</span>
            </div>
            <p className={cn("font-semibold", colors.text)}>
              {formatTimeRemaining(bed.remainingMinutes)}
            </p>
          </div>
          <div className="p-2 rounded-lg bg-muted">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              <Droplets className="w-3 h-3" />
              <span>Volume</span>
            </div>
            <p className="font-semibold text-foreground">
              {Math.round(bed.currentVolume)} ml
            </p>
          </div>
        </div>

        {/* Drip Rate */}
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Drip Rate</span>
            <span className="font-medium text-foreground">
              {bed.dripRate} gtt/min
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}
