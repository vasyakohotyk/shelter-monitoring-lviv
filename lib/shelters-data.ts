export type ShelterType = "underground" | "basement" | "metro" | "bunker" | "civil-defense";
export type ShelterStatus = "open" | "closed" | "maintenance" | "full";

export interface Shelter {
  id: string;
  name: string;
  nameUk: string;
  address: string;
  addressUk: string;
  district: string;
  districtUk: string;
  latitude: number;
  longitude: number;
  type: ShelterType;
  status: ShelterStatus;
  capacity: number;
  currentOccupancy: number;
  accessibility: {
    wheelchairAccessible: boolean;
    hasElevator: boolean;
    hasRamp: boolean;
  };
  amenities: string[];
  amenitiesUk: string[];
  contact: {
    phone?: string;
    manager?: string;
  };
  openingHours: string;
  lastUpdated: string;
  photoUrl?: string;
}

export const shelters: Shelter[] = [
  {
    id: "1",
    name: "Central Station Shelter",
    nameUk: "Укриття Центрального вокзалу",
    address: "1 Dwirtseva Square",
    addressUk: "Двірцева площа, 1",
    district: "Halytskyi",
    districtUk: "Галицький",
    latitude: 49.8397,
    longitude: 23.9957,
    type: "underground",
    status: "open",
    capacity: 500,
    currentOccupancy: 120,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "First aid", "Seating", "Ventilation", "Emergency lighting", "Phone charging"],
    amenitiesUk: ["Водопостачання", "Перша допомога", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Зарядка телефонів"],
    contact: {
      phone: "+380 32 226 2026",
      manager: "Oleksandr Petrenko",
    },
    openingHours: "24/7",
    lastUpdated: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    name: "Opera House Basement",
    nameUk: "Підвал Оперного театру",
    address: "28 Svobody Avenue",
    addressUk: "просп. Свободи, 28",
    district: "Halytskyi",
    districtUk: "Галицький",
    latitude: 49.8437,
    longitude: 24.0267,
    type: "basement",
    status: "open",
    capacity: 300,
    currentOccupancy: 45,
    accessibility: {
      wheelchairAccessible: false,
      hasElevator: false,
      hasRamp: false,
    },
    amenities: ["Seating", "Emergency lighting", "First aid"],
    amenitiesUk: ["Місця для сидіння", "Аварійне освітлення", "Перша допомога"],
    contact: {
      phone: "+380 32 272 8860",
    },
    openingHours: "During air alerts",
    lastUpdated: "2024-01-15T09:00:00Z",
  },
  {
    id: "3",
    name: "Ivan Franko Park Shelter",
    nameUk: "Укриття парку Івана Франка",
    address: "Ivan Franko Park",
    addressUk: "Парк ім. Івана Франка",
    district: "Halytskyi",
    districtUk: "Галицький",
    latitude: 49.8389,
    longitude: 24.0231,
    type: "bunker",
    status: "open",
    capacity: 200,
    currentOccupancy: 0,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: false,
      hasRamp: true,
    },
    amenities: ["Water supply", "Seating", "Ventilation", "Emergency lighting"],
    amenitiesUk: ["Водопостачання", "Місця для сидіння", "Вентиляція", "Аварійне освітлення"],
    contact: {
      phone: "+380 32 297 5780",
      manager: "Maria Kovalenko",
    },
    openingHours: "24/7",
    lastUpdated: "2024-01-15T08:45:00Z",
  },
  {
    id: "4",
    name: "Lviv Polytechnic Shelter",
    nameUk: "Укриття Львівської політехніки",
    address: "12 Stepana Bandery Street",
    addressUk: "вул. Степана Бандери, 12",
    district: "Shevchenkivskyi",
    districtUk: "Шевченківський",
    latitude: 49.8353,
    longitude: 24.0142,
    type: "basement",
    status: "open",
    capacity: 800,
    currentOccupancy: 210,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "First aid", "Seating", "Ventilation", "Emergency lighting", "Phone charging", "WiFi"],
    amenitiesUk: ["Водопостачання", "Перша допомога", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Зарядка телефонів", "WiFi"],
    contact: {
      phone: "+380 32 258 2111",
      manager: "Taras Shevchenko",
    },
    openingHours: "24/7",
    lastUpdated: "2024-01-15T11:00:00Z",
  },
  {
    id: "5",
    name: "Shopping Center Forum",
    nameUk: "ТЦ Форум",
    address: "7 Pid Dubom Street",
    addressUk: "вул. Під Дубом, 7б",
    district: "Lychakivskyi",
    districtUk: "Личаківський",
    latitude: 49.8312,
    longitude: 24.0456,
    type: "basement",
    status: "open",
    capacity: 400,
    currentOccupancy: 89,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "Seating", "Ventilation", "Emergency lighting", "Phone charging", "Restrooms"],
    amenitiesUk: ["Водопостачання", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Зарядка телефонів", "Туалети"],
    contact: {
      phone: "+380 32 232 7890",
    },
    openingHours: "10:00 - 22:00",
    lastUpdated: "2024-01-15T10:15:00Z",
  },
  {
    id: "6",
    name: "Hospital No. 5 Shelter",
    nameUk: "Укриття лікарні №5",
    address: "55 Mechnykova Street",
    addressUk: "вул. Мечникова, 55",
    district: "Frankivskyi",
    districtUk: "Франківський",
    latitude: 49.8256,
    longitude: 24.0089,
    type: "civil-defense",
    status: "open",
    capacity: 250,
    currentOccupancy: 30,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "First aid", "Medical equipment", "Seating", "Ventilation", "Emergency lighting", "Beds"],
    amenitiesUk: ["Водопостачання", "Перша допомога", "Медичне обладнання", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Ліжка"],
    contact: {
      phone: "+380 32 252 1234",
      manager: "Dr. Iryna Melnyk",
    },
    openingHours: "24/7",
    lastUpdated: "2024-01-15T09:30:00Z",
  },
  {
    id: "7",
    name: "School No. 28 Shelter",
    nameUk: "Укриття школи №28",
    address: "15 Heroiv UPA Street",
    addressUk: "вул. Героїв УПА, 15",
    district: "Sykhivskyi",
    districtUk: "Сихівський",
    latitude: 49.8034,
    longitude: 24.0512,
    type: "basement",
    status: "maintenance",
    capacity: 150,
    currentOccupancy: 0,
    accessibility: {
      wheelchairAccessible: false,
      hasElevator: false,
      hasRamp: true,
    },
    amenities: ["Seating", "Emergency lighting"],
    amenitiesUk: ["Місця для сидіння", "Аварійне освітлення"],
    contact: {
      phone: "+380 32 242 5678",
    },
    openingHours: "During school hours",
    lastUpdated: "2024-01-15T07:00:00Z",
  },
  {
    id: "8",
    name: "Arsen Stadium Shelter",
    nameUk: "Укриття стадіону Арена Львів",
    address: "199 Stryiska Street",
    addressUk: "вул. Стрийська, 199",
    district: "Sykhivskyi",
    districtUk: "Сихівський",
    latitude: 49.7765,
    longitude: 24.0234,
    type: "underground",
    status: "closed",
    capacity: 1000,
    currentOccupancy: 0,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "Seating", "Ventilation", "Emergency lighting", "Phone charging", "Restrooms", "First aid"],
    amenitiesUk: ["Водопостачання", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Зарядка телефонів", "Туалети", "Перша допомога"],
    contact: {
      phone: "+380 32 244 9900",
      manager: "Viktor Bondarenko",
    },
    openingHours: "During events and alerts",
    lastUpdated: "2024-01-14T18:00:00Z",
  },
  {
    id: "9",
    name: "Rynok Square Underground",
    nameUk: "Підземелля площі Ринок",
    address: "1 Rynok Square",
    addressUk: "пл. Ринок, 1",
    district: "Halytskyi",
    districtUk: "Галицький",
    latitude: 49.8417,
    longitude: 24.0318,
    type: "underground",
    status: "open",
    capacity: 350,
    currentOccupancy: 78,
    accessibility: {
      wheelchairAccessible: false,
      hasElevator: false,
      hasRamp: false,
    },
    amenities: ["Seating", "Emergency lighting", "Ventilation"],
    amenitiesUk: ["Місця для сидіння", "Аварійне освітлення", "Вентиляція"],
    contact: {
      phone: "+380 32 254 6000",
    },
    openingHours: "During air alerts",
    lastUpdated: "2024-01-15T10:45:00Z",
  },
  {
    id: "10",
    name: "Victoria Gardens Mall",
    nameUk: "ТРЦ Вікторія Гарденс",
    address: "226A Kulparkivska Street",
    addressUk: "вул. Кульпарківська, 226А",
    district: "Frankivskyi",
    districtUk: "Франківський",
    latitude: 49.8123,
    longitude: 23.9845,
    type: "basement",
    status: "open",
    capacity: 600,
    currentOccupancy: 145,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "Seating", "Ventilation", "Emergency lighting", "Phone charging", "Restrooms", "WiFi", "Children's area"],
    amenitiesUk: ["Водопостачання", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Зарядка телефонів", "Туалети", "WiFi", "Дитяча зона"],
    contact: {
      phone: "+380 32 295 5555",
    },
    openingHours: "10:00 - 22:00",
    lastUpdated: "2024-01-15T11:15:00Z",
  },
  {
    id: "11",
    name: "Pidzamche Civil Defense",
    nameUk: "Цивільний захист Підзамче",
    address: "45 Zamarstynivska Street",
    addressUk: "вул. Замарстинівська, 45",
    district: "Shevchenkivskyi",
    districtUk: "Шевченківський",
    latitude: 49.8567,
    longitude: 24.0234,
    type: "civil-defense",
    status: "open",
    capacity: 400,
    currentOccupancy: 56,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: false,
      hasRamp: true,
    },
    amenities: ["Water supply", "First aid", "Seating", "Ventilation", "Emergency lighting", "Beds", "Food storage"],
    amenitiesUk: ["Водопостачання", "Перша допомога", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Ліжка", "Зберігання їжі"],
    contact: {
      phone: "+380 32 233 4567",
      manager: "Andriy Lysenko",
    },
    openingHours: "24/7",
    lastUpdated: "2024-01-15T08:00:00Z",
  },
  {
    id: "12",
    name: "King Cross Leopolis",
    nameUk: "ТРЦ King Cross Leopolis",
    address: "30 Stryiska Street",
    addressUk: "вул. Стрийська, 30",
    district: "Lychakivskyi",
    districtUk: "Личаківський",
    latitude: 49.8189,
    longitude: 24.0378,
    type: "basement",
    status: "full",
    capacity: 450,
    currentOccupancy: 450,
    accessibility: {
      wheelchairAccessible: true,
      hasElevator: true,
      hasRamp: true,
    },
    amenities: ["Water supply", "Seating", "Ventilation", "Emergency lighting", "Phone charging", "Restrooms", "First aid"],
    amenitiesUk: ["Водопостачання", "Місця для сидіння", "Вентиляція", "Аварійне освітлення", "Зарядка телефонів", "Туалети", "Перша допомога"],
    contact: {
      phone: "+380 32 259 7000",
    },
    openingHours: "10:00 - 21:00",
    lastUpdated: "2024-01-15T11:30:00Z",
  },
];

export const districts = [
  { id: "all", name: "All Districts", nameUk: "Всі райони" },
  { id: "Halytskyi", name: "Halytskyi", nameUk: "Галицький" },
  { id: "Shevchenkivskyi", name: "Shevchenkivskyi", nameUk: "Шевченківський" },
  { id: "Frankivskyi", name: "Frankivskyi", nameUk: "Франківський" },
  { id: "Lychakivskyi", name: "Lychakivskyi", nameUk: "Личаківський" },
  { id: "Sykhivskyi", name: "Sykhivskyi", nameUk: "Сихівський" },
  { id: "Zaliznychnyi", name: "Zaliznychnyi", nameUk: "Залізничний" },
];

export const shelterTypes: { id: ShelterType; name: string; nameUk: string }[] = [
  { id: "underground", name: "Underground", nameUk: "Підземний" },
  { id: "basement", name: "Basement", nameUk: "Підвал" },
  { id: "metro", name: "Metro Station", nameUk: "Станція метро" },
  { id: "bunker", name: "Bunker", nameUk: "Бункер" },
  { id: "civil-defense", name: "Civil Defense", nameUk: "Цивільний захист" },
];

export const statusColors: Record<ShelterStatus, { bg: string; text: string; dot: string }> = {
  open: { bg: "bg-emerald-500/10", text: "text-emerald-700", dot: "bg-emerald-500" },
  closed: { bg: "bg-red-500/10", text: "text-red-700", dot: "bg-red-500" },
  maintenance: { bg: "bg-amber-500/10", text: "text-amber-700", dot: "bg-amber-500" },
  full: { bg: "bg-orange-500/10", text: "text-orange-700", dot: "bg-orange-500" },
};

export const statusLabels: Record<ShelterStatus, { en: string; uk: string }> = {
  open: { en: "Open", uk: "Відкрито" },
  closed: { en: "Closed", uk: "Закрито" },
  maintenance: { en: "Maintenance", uk: "Обслуговування" },
  full: { en: "Full", uk: "Заповнено" },
};
