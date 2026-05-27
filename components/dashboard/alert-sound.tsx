"use client"

import { useEffect, useRef, useCallback } from "react"
import { useMonitoringStore } from "@/lib/store"

export function AlertSound() {
  const { beds } = useMonitoringStore()
  const audioContextRef = useRef<AudioContext | null>(null)
  const lastAlertTimeRef = useRef<number>(0)

  const playAlertSound = useCallback(() => {
    const now = Date.now()
    // Prevent playing too frequently (minimum 5 seconds between alerts)
    if (now - lastAlertTimeRef.current < 5000) return
    lastAlertTimeRef.current = now

    try {
      // Create audio context on demand (requires user interaction first)
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      }

      const ctx = audioContextRef.current
      
      // Resume context if suspended
      if (ctx.state === "suspended") {
        ctx.resume()
      }

      // Create a more attention-grabbing alarm sound
      const playTone = (frequency: number, startTime: number, duration: number) => {
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)

        oscillator.type = "sine"
        oscillator.frequency.setValueAtTime(frequency, startTime)

        // Envelope
        gainNode.gain.setValueAtTime(0, startTime)
        gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.05)
        gainNode.gain.linearRampToValueAtTime(0.2, startTime + duration - 0.05)
        gainNode.gain.linearRampToValueAtTime(0, startTime + duration)

        oscillator.start(startTime)
        oscillator.stop(startTime + duration)
      }

      const currentTime = ctx.currentTime

      // Play alternating high-low tones (classic alarm pattern)
      for (let i = 0; i < 3; i++) {
        playTone(880, currentTime + i * 0.4, 0.2) // High A
        playTone(660, currentTime + i * 0.4 + 0.2, 0.2) // Low E
      }
    } catch {
      // Silently fail if audio is not supported
    }
  }, [])

  useEffect(() => {
    const alarmingBeds = beds.filter((bed) => bed.isAlarming)
    
    if (alarmingBeds.length > 0) {
      playAlertSound()
    }
  }, [beds, playAlertSound])

  // Cleanup
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  return null
}
