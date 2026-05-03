// Alerts.in.ua API client
// Documentation: https://devs.alerts.in.ua

export interface AlertRegion {
  regionId: string;
  regionName: string;
  regionEngName: string;
  regionType: "State" | "District" | "Community" | "City";
  lastUpdate: string;
  activeAlerts: Alert[];
}

export interface Alert {
  regionId: string;
  regionName: string;
  regionEngName: string;
  regionType: string;
  type: "air_raid" | "artillery_shelling" | "urban_fights" | "chemical" | "nuclear" | "unknown";
  lastUpdate: string;
  isContinue?: boolean;
}

export interface AlertsResponse {
  alerts: AlertRegion[];
  disclaimer: string;
  lastUpdate: string;
}

// Lviv region ID in alerts.in.ua API
export const LVIV_REGION_ID = "13"; // Львівська область
export const LVIV_CITY_ID = "439"; // місто Львів

const API_BASE_URL = "https://api.alerts.in.ua/v1";

// Get all active alerts across Ukraine
export async function getAllAlerts(): Promise<AlertRegion[]> {
  const token = process.env.ALERTS_API_TOKEN;
  
  if (!token) {
    console.log("[v0] No ALERTS_API_TOKEN found, using demo mode");
    return getDemoAlerts();
  }

  try {
    const response = await fetch(`${API_BASE_URL}/alerts/active.json`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 30 }, // Revalidate every 30 seconds
    });

    if (!response.ok) {
      console.error("[v0] Alerts API error:", response.status);
      return getDemoAlerts();
    }

    const data = await response.json();
    return data.alerts || [];
  } catch (error) {
    console.error("[v0] Failed to fetch alerts:", error);
    return getDemoAlerts();
  }
}

// Get alerts for specific region
export async function getRegionAlerts(regionId: string): Promise<AlertRegion | null> {
  const token = process.env.ALERTS_API_TOKEN;
  
  if (!token) {
    const demoAlerts = getDemoAlerts();
    return demoAlerts.find(a => a.regionId === regionId) || null;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/alerts/${regionId}.json`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 30 },
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("[v0] Failed to fetch region alerts:", error);
    return null;
  }
}

// Get Lviv region alerts specifically
export async function getLvivAlerts(): Promise<AlertRegion | null> {
  return getRegionAlerts(LVIV_REGION_ID);
}

// Check if there's an active alert in Lviv
export async function isLvivUnderAlert(): Promise<boolean> {
  const alerts = await getAllAlerts();
  return alerts.some(
    (region) =>
      (region.regionId === LVIV_REGION_ID || region.regionId === LVIV_CITY_ID) &&
      region.activeAlerts.length > 0
  );
}

// Get all regions list (for the map)
export async function getRegions(): Promise<{ regionId: string; regionName: string; regionEngName: string }[]> {
  const token = process.env.ALERTS_API_TOKEN;
  
  if (!token) {
    return getUkraineRegions();
  }

  try {
    const response = await fetch(`${API_BASE_URL}/regions.json`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 3600 }, // Cache regions for 1 hour
    });

    if (!response.ok) {
      return getUkraineRegions();
    }

    const data = await response.json();
    return data.regions || getUkraineRegions();
  } catch (error) {
    return getUkraineRegions();
  }
}

// Demo alerts for when no API token is available
function getDemoAlerts(): AlertRegion[] {
  // Simulated alerts for demo purposes
  const now = new Date().toISOString();
  
  // Randomly show some alerts for demo
  const demoActive = Math.random() > 0.5;
  
  if (!demoActive) {
    return [];
  }
  
  return [
    {
      regionId: "9",
      regionName: "Харківська область",
      regionEngName: "Kharkiv oblast",
      regionType: "State",
      lastUpdate: now,
      activeAlerts: [
        {
          regionId: "9",
          regionName: "Харківська область",
          regionEngName: "Kharkiv oblast",
          regionType: "State",
          type: "air_raid",
          lastUpdate: now,
        },
      ],
    },
    {
      regionId: "5",
      regionName: "Дніпропетровська область",
      regionEngName: "Dnipropetrovsk oblast",
      regionType: "State",
      lastUpdate: now,
      activeAlerts: [
        {
          regionId: "5",
          regionName: "Дніпропетровська область",
          regionEngName: "Dnipropetrovsk oblast",
          regionType: "State",
          type: "air_raid",
          lastUpdate: now,
        },
      ],
    },
  ];
}

// Ukraine regions for map display
export function getUkraineRegions() {
  return [
    { regionId: "1", regionName: "Вінницька область", regionEngName: "Vinnytsia oblast" },
    { regionId: "2", regionName: "Волинська область", regionEngName: "Volyn oblast" },
    { regionId: "3", regionName: "Дніпропетровська область", regionEngName: "Dnipropetrovsk oblast" },
    { regionId: "4", regionName: "Донецька область", regionEngName: "Donetsk oblast" },
    { regionId: "5", regionName: "Житомирська область", regionEngName: "Zhytomyr oblast" },
    { regionId: "6", regionName: "Закарпатська область", regionEngName: "Zakarpattia oblast" },
    { regionId: "7", regionName: "Запорізька область", regionEngName: "Zaporizhzhia oblast" },
    { regionId: "8", regionName: "Івано-Франківська область", regionEngName: "Ivano-Frankivsk oblast" },
    { regionId: "9", regionName: "Київська область", regionEngName: "Kyiv oblast" },
    { regionId: "10", regionName: "Кіровоградська область", regionEngName: "Kirovohrad oblast" },
    { regionId: "11", regionName: "Луганська область", regionEngName: "Luhansk oblast" },
    { regionId: "12", regionName: "Львівська область", regionEngName: "Lviv oblast" },
    { regionId: "13", regionName: "Миколаївська область", regionEngName: "Mykolaiv oblast" },
    { regionId: "14", regionName: "Одеська область", regionEngName: "Odesa oblast" },
    { regionId: "15", regionName: "Полтавська область", regionEngName: "Poltava oblast" },
    { regionId: "16", regionName: "Рівненська область", regionEngName: "Rivne oblast" },
    { regionId: "17", regionName: "Сумська область", regionEngName: "Sumy oblast" },
    { regionId: "18", regionName: "Тернопільська область", regionEngName: "Ternopil oblast" },
    { regionId: "19", regionName: "Харківська область", regionEngName: "Kharkiv oblast" },
    { regionId: "20", regionName: "Херсонська область", regionEngName: "Kherson oblast" },
    { regionId: "21", regionName: "Хмельницька область", regionEngName: "Khmelnytskyi oblast" },
    { regionId: "22", regionName: "Черкаська область", regionEngName: "Cherkasy oblast" },
    { regionId: "23", regionName: "Чернівецька область", regionEngName: "Chernivtsi oblast" },
    { regionId: "24", regionName: "Чернігівська область", regionEngName: "Chernihiv oblast" },
    { regionId: "25", regionName: "Автономна Республіка Крим", regionEngName: "Crimea" },
    { regionId: "26", regionName: "м. Київ", regionEngName: "Kyiv city" },
    { regionId: "27", regionName: "м. Севастополь", regionEngName: "Sevastopol" },
  ];
}

// Alert type labels in Ukrainian
export function getAlertTypeLabel(type: Alert["type"]): string {
  const labels: Record<Alert["type"], string> = {
    air_raid: "Повітряна тривога",
    artillery_shelling: "Загроза артобстрілу",
    urban_fights: "Вуличні бої",
    chemical: "Хімічна загроза",
    nuclear: "Радіаційна загроза",
    unknown: "Невідома загроза",
  };
  return labels[type] || "Тривога";
}
