import { NextResponse } from "next/server"

interface MonitoringData {
  bedId: string
  percentage: number
  dripRate: number
  totalVolume: number
}

interface CalculatedData extends MonitoringData {
  remainingVolume: number
  estimatedTimeToEmpty: number // in minutes
  status: "safe" | "warning" | "critical"
}

function getStatus(percentage: number): "safe" | "warning" | "critical" {
  if (percentage >= 50) return "safe"
  if (percentage >= 15) return "warning"
  return "critical"
}

function calculateEstimatedTime(remainingVolume: number, dripRate: number): number {
  if (dripRate <= 0) return Infinity
  // Assuming 1 gtt = 0.05 ml (20 drops per ml - standard macro drip)
  const mlPerMinute = dripRate / 20
  return remainingVolume / mlPerMinute
}

export async function POST(request: Request) {
  try {
    const data: MonitoringData = await request.json()

    // Validate input
    if (
      !data.bedId ||
      typeof data.percentage !== "number" ||
      typeof data.dripRate !== "number" ||
      typeof data.totalVolume !== "number"
    ) {
      return NextResponse.json(
        { error: "Invalid input data" },
        { status: 400 }
      )
    }

    // Calculate remaining volume and ETC
    const remainingVolume = (data.percentage / 100) * data.totalVolume
    const estimatedTimeToEmpty = calculateEstimatedTime(remainingVolume, data.dripRate)
    const status = getStatus(data.percentage)

    const result: CalculatedData = {
      ...data,
      remainingVolume: Math.round(remainingVolume * 100) / 100,
      estimatedTimeToEmpty: Math.round(estimatedTimeToEmpty * 100) / 100,
      status,
    }

    return NextResponse.json(result)
  } catch {
    return NextResponse.json(
      { error: "Failed to process monitoring data" },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: "VitalFlow Monitoring API",
    version: "1.0.0",
    endpoints: {
      POST: "Submit monitoring data for calculation",
    },
    dataFormat: {
      bedId: "string",
      percentage: "number (0-100)",
      dripRate: "number (gtt/min)",
      totalVolume: "number (ml)",
    },
  })
}
