"use client"

import { useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { ModeSelector } from "@/components/dashboard/mode-selector"
import { ManualEntryBar } from "@/components/dashboard/manual-entry-bar"
import { CameraView } from "@/components/dashboard/camera-view"
import { BedCardsGrid } from "@/components/dashboard/bed-cards-grid"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { AlertSound } from "@/components/dashboard/alert-sound"
import { NotificationToast } from "@/components/dashboard/notification-toast"
import { useMonitoringStore } from "@/lib/store"

export default function DashboardPage() {
  const { activeMode, beds, updateAllBeds } = useMonitoringStore()

  // Simulate real-time fluid decrease
  useEffect(() => {
    const interval = setInterval(() => {
      if (beds.length > 0) {
        updateAllBeds()
      }
    }, 3000) // Update every 3 seconds for demo

    return () => clearInterval(interval)
  }, [beds.length, updateAllBeds])

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Mode Selection */}
        <ModeSelector />
        
        {/* Stats Overview */}
        <StatsOverview />
        
        {/* Conditional Content Based on Mode */}
        {activeMode === "manual" && (
          <ManualEntryBar />
        )}
        
        {activeMode === "ai-camera" && (
          <CameraView />
        )}
        
        {/* Bed Cards Grid */}
        {beds.length > 0 && (
          <BedCardsGrid />
        )}
        
        {/* Empty State */}
        {beds.length === 0 && activeMode && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <svg
                className="w-8 h-8 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-1">
              No Active Monitoring
            </h3>
            <p className="text-muted-foreground text-sm">
              {activeMode === "manual"
                ? "Enter bed details above to start monitoring"
                : "Position IV bag in camera view to begin detection"}
            </p>
          </div>
        )}
        
        {/* Initial State with Doctor Image */}
        {!activeMode && (
          <div className="py-6">
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-lg">
              <div className="grid lg:grid-cols-2 items-stretch">
                {/* Welcome Content */}
                <div className="p-8 lg:p-10 flex flex-col justify-center order-2 lg:order-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/15 text-primary rounded-full text-sm font-medium mb-5 w-fit">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    Ready to Monitor
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 text-balance">
                    Welcome to VitalFlow
                  </h2>
                  <p className="text-muted-foreground mb-8 leading-relaxed text-base">
                    Select your preferred monitoring mode above to begin tracking IV fluid levels. 
                    Our system provides real-time alerts to ensure patient safety.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
                      <div className="w-12 h-12 rounded-xl bg-status-safe/20 flex items-center justify-center shrink-0">
                        <svg className="w-6 h-6 text-status-safe" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Real-time Tracking</p>
                        <p className="text-xs text-muted-foreground">Live fluid monitoring</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
                      <div className="w-12 h-12 rounded-xl bg-status-warning/20 flex items-center justify-center shrink-0">
                        <svg className="w-6 h-6 text-status-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Smart Alerts</p>
                        <p className="text-xs text-muted-foreground">Early warning system</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Doctor Image */}
                <div className="relative order-1 lg:order-2">
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[400px] relative overflow-hidden">
                    <img
                      src="/images/doctor-hero.jpg"
                      alt="Healthcare professional"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-card/30 lg:to-card" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Alert Sound Handler */}
      <AlertSound />
      <NotificationToast />
    </div>
  )
}
