import { NextResponse } from "next/server";
import { getLvivAlerts, isLvivUnderAlert, getAlertTypeLabel } from "@/lib/alerts-api";

export const dynamic = "force-dynamic";
export const revalidate = 30;

export async function GET() {
  try {
    const lvivAlert = await getLvivAlerts();
    const isUnderAlert = await isLvivUnderAlert();
    const isDemo = !process.env.ALERTS_API_TOKEN;

    return NextResponse.json({
      success: true,
      isDemo,
      regionName: "Львівська область",
      regionEngName: "Lviv oblast",
      isUnderAlert,
      lastUpdate: new Date().toISOString(),
      alerts: lvivAlert?.activeAlerts.map((alert) => ({
        type: alert.type,
        typeLabel: getAlertTypeLabel(alert.type),
        lastUpdate: alert.lastUpdate,
      })) || [],
    });
  } catch (error) {
    console.error("[v0] Lviv alerts API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch Lviv alerts", isDemo: true, isUnderAlert: false, alerts: [] },
      { status: 500 }
    );
  }
}
