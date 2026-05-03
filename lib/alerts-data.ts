export type AlertType = "air-raid" | "shelter-update" | "emergency" | "info";
export type AlertSeverity = "critical" | "warning" | "info";

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  titleUk: string;
  message: string;
  messageUk: string;
  timestamp: string;
  isActive: boolean;
  affectedDistricts?: string[];
  relatedShelterId?: string;
}

export const alerts: Alert[] = [
  {
    id: "a1",
    type: "air-raid",
    severity: "critical",
    title: "Air Raid Alert",
    titleUk: "Повітряна тривога",
    message: "Air raid alert in effect for Lviv region. Please proceed to the nearest shelter immediately.",
    messageUk: "У Львівській області оголошено повітряну тривогу. Негайно прямуйте до найближчого укриття.",
    timestamp: "2024-01-15T11:45:00Z",
    isActive: false,
    affectedDistricts: ["Halytskyi", "Shevchenkivskyi", "Frankivskyi", "Lychakivskyi", "Sykhivskyi", "Zaliznychnyi"],
  },
  {
    id: "a2",
    type: "shelter-update",
    severity: "warning",
    title: "Shelter Status Change",
    titleUk: "Зміна статусу укриття",
    message: "Arena Lviv Stadium shelter is now closed for scheduled maintenance until January 20th.",
    messageUk: "Укриття стадіону Арена Львів закрито на планове обслуговування до 20 січня.",
    timestamp: "2024-01-14T18:00:00Z",
    isActive: true,
    relatedShelterId: "8",
  },
  {
    id: "a3",
    type: "shelter-update",
    severity: "warning",
    title: "Shelter at Full Capacity",
    titleUk: "Укриття заповнене",
    message: "King Cross Leopolis shelter has reached full capacity. Please use alternative shelters.",
    messageUk: "Укриття ТРЦ King Cross Leopolis досягло повної місткості. Використовуйте альтернативні укриття.",
    timestamp: "2024-01-15T11:30:00Z",
    isActive: true,
    relatedShelterId: "12",
  },
  {
    id: "a4",
    type: "info",
    severity: "info",
    title: "New Shelter Added",
    titleUk: "Додано нове укриття",
    message: "A new civil defense shelter has been added at Pidzamche district with 400 person capacity.",
    messageUk: "На Підзамчі додано нове укриття цивільного захисту на 400 осіб.",
    timestamp: "2024-01-13T09:00:00Z",
    isActive: true,
    relatedShelterId: "11",
  },
  {
    id: "a5",
    type: "emergency",
    severity: "critical",
    title: "Power Outage",
    titleUk: "Відключення електроенергії",
    message: "Scheduled power outage in Sykhivskyi district from 14:00 to 18:00. Emergency lighting activated in shelters.",
    messageUk: "Планове відключення електроенергії в Сихівському районі з 14:00 до 18:00. В укриттях активовано аварійне освітлення.",
    timestamp: "2024-01-15T08:00:00Z",
    isActive: true,
    affectedDistricts: ["Sykhivskyi"],
  },
  {
    id: "a6",
    type: "info",
    severity: "info",
    title: "Shelter Upgrade Complete",
    titleUk: "Модернізацію укриття завершено",
    message: "Victoria Gardens Mall shelter now has WiFi and a dedicated children's area.",
    messageUk: "В укритті ТРЦ Вікторія Гарденс тепер є WiFi та виділена дитяча зона.",
    timestamp: "2024-01-12T15:30:00Z",
    isActive: true,
    relatedShelterId: "10",
  },
  {
    id: "a7",
    type: "shelter-update",
    severity: "info",
    title: "Extended Hours",
    titleUk: "Продовжені години роботи",
    message: "Central Station Shelter will operate 24/7 during the winter period.",
    messageUk: "Укриття Центрального вокзалу працюватиме цілодобово протягом зимового періоду.",
    timestamp: "2024-01-10T12:00:00Z",
    isActive: true,
    relatedShelterId: "1",
  },
  {
    id: "a8",
    type: "air-raid",
    severity: "critical",
    title: "Air Raid Alert Ended",
    titleUk: "Відбій повітряної тривоги",
    message: "Air raid alert has ended. You may safely leave shelters.",
    messageUk: "Відбій повітряної тривоги. Можете безпечно залишати укриття.",
    timestamp: "2024-01-15T10:30:00Z",
    isActive: false,
  },
];

export const alertTypeLabels: Record<AlertType, { en: string; uk: string; icon: string }> = {
  "air-raid": { en: "Air Raid", uk: "Повітряна тривога", icon: "Siren" },
  "shelter-update": { en: "Shelter Update", uk: "Оновлення укриття", icon: "Building" },
  "emergency": { en: "Emergency", uk: "Надзвичайна ситуація", icon: "AlertTriangle" },
  "info": { en: "Information", uk: "Інформація", icon: "Info" },
};

export const severityColors: Record<AlertSeverity, { bg: string; border: string; text: string; icon: string }> = {
  critical: { bg: "bg-red-500/10", border: "border-red-500/50", text: "text-red-700", icon: "text-red-500" },
  warning: { bg: "bg-amber-500/10", border: "border-amber-500/50", text: "text-amber-700", icon: "text-amber-500" },
  info: { bg: "bg-sky-500/10", border: "border-sky-500/50", text: "text-sky-700", icon: "text-sky-500" },
};
