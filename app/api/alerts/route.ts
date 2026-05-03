import { NextResponse } from "next/server";
import { getAllAlerts, getAlertTypeLabel } from "@/lib/alerts-api";

export const dynamic = "force-dynamic";
export const revalidate = 30; // Revalidate every 30 seconds

export async function GET() {
  try {
    const alerts = await getAllAlerts();
    
    // Transform alerts for frontend
    const formattedAlerts = alerts.map((region) => ({
      regionId: region.regionId,
      regionName: region.regionName,
      regionEngName: region.regionEngName,
      lastUpdate: region.lastUpdate,
      hasAlert: region.activeAlerts.length > 0,
      alerts: region.activeAlerts.map((alert) => ({
        type: alert.type,
        typeLabel: getAlertTypeLabel(alert.type),
        lastUpdate: alert.lastUpdate,
      })),
    }));

    // Check if we're using demo mode
    const isDemo = !process.env.ALERTS_API_TOKEN;

    return NextResponse.json({
      success: true,
      isDemo,
      lastUpdate: new Date().toISOString(),
      alertsCount: alerts.length,
      alerts: formattedAlerts,
    });
  } catch (error) {
    console.error("[v0] API route error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch alerts", isDemo: true, alerts: [] },
      { status: 500 }
    );
  }
}
