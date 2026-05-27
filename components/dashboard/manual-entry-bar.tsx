"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { useMonitoringStore } from "@/lib/store"

const bedNumbers = Array.from({ length: 20 }, (_, i) => `Bed ${i + 1}`)

export function ManualEntryBar() {
  const { addBed, beds } = useMonitoringStore()
  const [bedNumber, setBedNumber] = useState("")
  const [totalVolume, setTotalVolume] = useState("")
  const [dripRate, setDripRate] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!bedNumber || !totalVolume || !dripRate) return
    
    addBed({
      bedNumber,
      totalVolume: Number(totalVolume),
      dripRate: Number(dripRate),
    })
    
    // Reset form
    setBedNumber("")
    setTotalVolume("")
    setDripRate("")
  }

  // Filter out already monitored beds
  const availableBeds = bedNumbers.filter(
    (bed) => !beds.some((b) => b.bedNumber === bed)
  )

  return (
    <Card className="p-4 mb-6 bg-card border-border">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          {/* Bed Number */}
          <div className="flex-1 min-w-[140px] space-y-1.5">
            <Label htmlFor="bed-number" className="text-sm font-medium">
              Bed Number
            </Label>
            <Select value={bedNumber} onValueChange={setBedNumber}>
              <SelectTrigger id="bed-number" className="h-10">
                <SelectValue placeholder="Select bed" />
              </SelectTrigger>
              <SelectContent>
                {availableBeds.map((bed) => (
                  <SelectItem key={bed} value={bed}>
                    {bed}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Total Volume */}
          <div className="flex-1 min-w-[140px] space-y-1.5">
            <Label htmlFor="total-volume" className="text-sm font-medium">
              Total Volume (ml)
            </Label>
            <Input
              id="total-volume"
              type="number"
              placeholder="e.g. 1000"
              value={totalVolume}
              onChange={(e) => setTotalVolume(e.target.value)}
              min={100}
              max={5000}
              className="h-10"
            />
          </div>

          {/* Drip Rate */}
          <div className="flex-1 min-w-[140px] space-y-1.5">
            <Label htmlFor="drip-rate" className="text-sm font-medium">
              Drip Rate (gtt/min)
            </Label>
            <Input
              id="drip-rate"
              type="number"
              placeholder="e.g. 20"
              value={dripRate}
              onChange={(e) => setDripRate(e.target.value)}
              min={1}
              max={200}
              className="h-10"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="h-10 px-6 bg-primary hover:bg-primary/90"
            disabled={!bedNumber || !totalVolume || !dripRate}
          >
            <Plus className="w-4 h-4 mr-2" />
            Start Monitoring
          </Button>
        </div>
      </form>
    </Card>
  )
}
