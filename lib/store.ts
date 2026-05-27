import { create } from "zustand"
import {
  BedMonitor,
  MonitoringMethod,
  ManualEntryData,
  getFluidStatus,
  calculateRemainingMinutes,
  calculateEstimatedEmptyTime,
  samplePatients,
} from "./types"

interface MonitoringStore {
  beds: BedMonitor[]
  activeMode: MonitoringMethod | null
  cameraPermission: "granted" | "denied" | "prompt" | null
  
  // Actions
  setActiveMode: (mode: MonitoringMethod | null) => void
  setCameraPermission: (permission: "granted" | "denied" | "prompt") => void
  addBed: (data: ManualEntryData) => void
  updateBedPercentage: (bedId: string, percentage: number) => void
  removeBed: (bedId: string) => void
  updateAllBeds: () => void
  clearAlarm: (bedId: string) => void
}

let bedCounter = 0

export const useMonitoringStore = create<MonitoringStore>((set, get) => ({
  beds: [],
  activeMode: null,
  cameraPermission: null,

  setActiveMode: (mode) => set({ activeMode: mode }),
  
  setCameraPermission: (permission) => set({ cameraPermission: permission }),
  
  addBed: (data) => {
    const { beds } = get()
    bedCounter++
    
    // Use detected percentage if provided, otherwise start at 100%
    const percentage = data.detectedPercentage ?? 100
    const currentVolume = (percentage / 100) * data.totalVolume
    const remainingMinutes = calculateRemainingMinutes(currentVolume, data.dripRate)
    
    // Check if should alarm immediately (low fluid)
    const status = getFluidStatus(percentage)
    const isAlarming = remainingMinutes <= 5 || percentage < 15
    
    const newBed: BedMonitor = {
      id: `bed-${bedCounter}-${Date.now()}`,
      bedNumber: data.bedNumber,
      patientName: samplePatients[beds.length % samplePatients.length],
      method: get().activeMode || "manual",
      totalVolume: data.totalVolume,
      currentVolume,
      dripRate: data.dripRate,
      percentage,
      status,
      estimatedEmptyTime: calculateEstimatedEmptyTime(currentVolume, data.dripRate),
      remainingMinutes,
      isAlarming,
      startedAt: new Date(),
    }
    
    set({ beds: [...beds, newBed] })
  },
  
  updateBedPercentage: (bedId, percentage) => {
    const { beds } = get()
    
    set({
      beds: beds.map((bed) => {
        if (bed.id !== bedId) return bed
        
        const currentVolume = (percentage / 100) * bed.totalVolume
        const remainingMinutes = calculateRemainingMinutes(currentVolume, bed.dripRate)
        const status = getFluidStatus(percentage)
        const isAlarming = remainingMinutes <= 5 || percentage < 15
        
        return {
          ...bed,
          percentage,
          currentVolume,
          status,
          remainingMinutes,
          estimatedEmptyTime: calculateEstimatedEmptyTime(currentVolume, bed.dripRate),
          isAlarming,
        }
      }),
    })
  },
  
  removeBed: (bedId) => {
    set({ beds: get().beds.filter((bed) => bed.id !== bedId) })
  },
  
  // Simulate fluid decrease over time
  updateAllBeds: () => {
    const { beds } = get()
    
    set({
      beds: beds.map((bed) => {
        // Decrease by ~0.5-1% per update (simulating real-time drip)
        const decreaseRate = 0.5 + Math.random() * 0.5
        const newPercentage = Math.max(0, bed.percentage - decreaseRate)
        const currentVolume = (newPercentage / 100) * bed.totalVolume
        const remainingMinutes = calculateRemainingMinutes(currentVolume, bed.dripRate)
        const status = getFluidStatus(newPercentage)
        const isAlarming = remainingMinutes <= 5 || newPercentage < 15
        
        return {
          ...bed,
          percentage: newPercentage,
          currentVolume,
          status,
          remainingMinutes,
          estimatedEmptyTime: calculateEstimatedEmptyTime(currentVolume, bed.dripRate),
          isAlarming,
        }
      }),
    })
  },
  
  clearAlarm: (bedId) => {
    const { beds } = get()
    set({
      beds: beds.map((bed) =>
        bed.id === bedId ? { ...bed, isAlarming: false } : bed
      ),
    })
  },
}))
