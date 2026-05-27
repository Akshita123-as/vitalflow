"use client"

import { useEffect, useRef } from "react"
import { toast } from "sonner"
import { useMonitoringStore } from "@/lib/store"

export function NotificationToast() {
  const { beds } = useMonitoringStore()
  const notifiedBedsRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    beds.forEach((bed) => {
      // Check if bed is in alarming state and hasn't been notified
      if (bed.isAlarming && !notifiedBedsRef.current.has(bed.id)) {
        notifiedBedsRef.current.add(bed.id)
        
        toast.error(`IV Bag Almost Empty!`, {
          description: `${bed.bedNumber} - ${bed.patientName}: Only ${Math.round(bed.percentage)}% remaining`,
          duration: 10000,
          important: true,
        })
      }
      
      // Remove from notified set when no longer alarming
      if (!bed.isAlarming && notifiedBedsRef.current.has(bed.id)) {
        notifiedBedsRef.current.delete(bed.id)
      }
    })
  }, [beds])

  return null
}
