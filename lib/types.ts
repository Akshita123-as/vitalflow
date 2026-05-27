export type MonitoringMethod = "ai-camera" | "manual"

export type FluidStatus = "safe" | "warning" | "critical"

export interface BedMonitor {
  id: string
  bedNumber: string
  patientName: string
  method: MonitoringMethod
  totalVolume: number // ml
  currentVolume: number // ml
  dripRate: number // gtt/min (drops per minute)
  percentage: number
  status: FluidStatus
  estimatedEmptyTime: Date | null
  remainingMinutes: number
  isAlarming: boolean
  startedAt: Date
}

export interface ManualEntryData {
  bedNumber: string
  totalVolume: number
  dripRate: number
  detectedPercentage?: number // Optional: from AI camera detection
}

export function getFluidStatus(percentage: number): FluidStatus {
  if (percentage >= 50) return "safe"
  if (percentage >= 15) return "warning"
  return "critical"
}

export function calculateRemainingMinutes(
  currentVolume: number,
  dripRate: number
): number {
  if (dripRate <= 0) return Infinity
  // Assuming 1 gtt = 0.05 ml (20 drops per ml - standard macro drip)
  const mlPerMinute = dripRate / 20
  return currentVolume / mlPerMinute
}

export function calculateEstimatedEmptyTime(
  currentVolume: number,
  dripRate: number
): Date | null {
  const remainingMinutes = calculateRemainingMinutes(currentVolume, dripRate)
  if (!isFinite(remainingMinutes)) return null
  
  const now = new Date()
  return new Date(now.getTime() + remainingMinutes * 60 * 1000)
}

export function formatTimeRemaining(minutes: number): string {
  if (!isFinite(minutes) || minutes < 0) return "--:--"
  
  const hours = Math.floor(minutes / 60)
  const mins = Math.floor(minutes % 60)
  
  if (hours > 0) {
    return `${hours}h ${mins}m`
  }
  return `${mins}m`
}

// Sample patient names for demo
export const samplePatients = [
  "Sarah Johnson",
  "Michael Chen",
  "Emily Davis",
  "James Wilson",
  "Maria Garcia",
  "Robert Taylor",
  "Linda Martinez",
  "David Anderson",
  "Jennifer Thomas",
  "William Jackson",
]
