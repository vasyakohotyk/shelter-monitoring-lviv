"use client";

import { useMemo } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
  Legend
} from "recharts";
import { 
  Building2, 
  Users, 
  TrendingUp, 
  MapPin,
  Activity,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart";
import { SiteHeader } from "@/components/site-header";
import { shelters, districts, shelterTypes, type ShelterStatus } from "@/lib/shelters-data";
import { cn } from "@/lib/utils";

// Chart colors (not CSS variables for Recharts compatibility)
const COLORS = {
  primary: "#0ea5e9",
  secondary: "#8b5cf6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  muted: "#6b7280",
};

const STATUS_COLORS: Record<ShelterStatus, string> = {
  open: COLORS.success,
  closed: COLORS.danger,
  maintenance: COLORS.warning,
  full: "#f97316",
};

export default function AnalyticsPage() {
  // Calculate statistics
  const stats = useMemo(() => {
    const totalShelters = shelters.length;
    const openShelters = shelters.filter((s) => s.status === "open").length;
    const totalCapacity = shelters.reduce((sum, s) => sum + s.capacity, 0);
    const currentOccupancy = shelters.reduce((sum, s) => sum + s.currentOccupancy, 0);
    const accessibleShelters = shelters.filter((s) => s.accessibility.wheelchairAccessible).length;
    
    return {
      totalShelters,
      openShelters,
      totalCapacity,
      currentOccupancy,
      occupancyRate: Math.round((currentOccupancy / totalCapacity) * 100),
      accessibleShelters,
      accessibilityRate: Math.round((accessibleShelters / totalShelters) * 100),
    };
  }, []);

  // District data for bar chart
  const districtData = useMemo(() => {
    return districts
      .filter((d) => d.id !== "all")
      .map((district) => {
        const districtShelters = shelters.filter((s) => s.district === district.id);
        const capacity = districtShelters.reduce((sum, s) => sum + s.capacity, 0);
        const occupancy = districtShelters.reduce((sum, s) => sum + s.currentOccupancy, 0);
        return {
          name: district.nameUk,
          shelters: districtShelters.length,
          capacity,
          occupancy,
          available: capacity - occupancy,
        };
      })
      .sort((a, b) => b.capacity - a.capacity);
  }, []);

  // Status distribution for pie chart
  const statusData = useMemo(() => {
    const statusCounts: Record<ShelterStatus, number> = {
      open: 0,
      closed: 0,
      maintenance: 0,
      full: 0,
    };
    
    shelters.forEach((s) => {
      statusCounts[s.status]++;
    });

    return [
      { name: "Відкрито", value: statusCounts.open, color: STATUS_COLORS.open },
      { name: "Закрито", value: statusCounts.closed, color: STATUS_COLORS.closed },
      { name: "Обслуговування", value: statusCounts.maintenance, color: STATUS_COLORS.maintenance },
      { name: "Заповнено", value: statusCounts.full, color: STATUS_COLORS.full },
    ].filter((item) => item.value > 0);
  }, []);

  // Type distribution for bar chart
  const typeData = useMemo(() => {
    return shelterTypes.map((type) => {
      const typeShelters = shelters.filter((s) => s.type === type.id);
      return {
        name: type.nameUk,
        count: typeShelters.length,
        capacity: typeShelters.reduce((sum, s) => sum + s.capacity, 0),
      };
    }).filter((item) => item.count > 0);
  }, []);

  // Simulated hourly occupancy trend
  const occupancyTrend = useMemo(() => {
    const hours = [];
    for (let i = 0; i < 24; i++) {
      // Simulate higher occupancy during evening/night
      const baseOccupancy = stats.currentOccupancy;
      const hourFactor = i >= 18 || i <= 6 ? 1.2 : i >= 9 && i <= 17 ? 0.7 : 1;
      const randomFactor = 0.9 + Math.random() * 0.2;
      hours.push({
        hour: `${i.toString().padStart(2, "0")}:00`,
        occupancy: Math.round(baseOccupancy * hourFactor * randomFactor),
        capacity: stats.totalCapacity,
      });
    }
    return hours;
  }, [stats]);

  // Top shelters by capacity utilization
  const topShelters = useMemo(() => {
    return [...shelters]
      .map((s) => ({
        name: s.nameUk,
        district: s.districtUk,
        utilization: Math.round((s.currentOccupancy / s.capacity) * 100),
        occupancy: s.currentOccupancy,
        capacity: s.capacity,
      }))
      .sort((a, b) => b.utilization - a.utilization)
      .slice(0, 5);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold">Аналітика</h1>
          <p className="text-muted-foreground mt-1">
            Статистика та аналіз даних про укриття міста Львів
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Всього укриттів</p>
                  <p className="text-3xl font-bold">{stats.totalShelters}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Загальна місткість</p>
                  <p className="text-3xl font-bold">{stats.totalCapacity.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-sky-500/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-sky-500" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Заповненість</p>
                  <p className="text-3xl font-bold">{stats.occupancyRate}%</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Доступних</p>
                  <p className="text-3xl font-bold">{stats.accessibilityRate}%</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* District Capacity Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Місткість за районами
              </CardTitle>
              <CardDescription>Розподіл місткості укриттів по районах міста</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  capacity: { label: "Місткість", color: COLORS.primary },
                  occupancy: { label: "Заповненість", color: COLORS.warning },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={districtData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={100} fontSize={12} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="capacity" fill={COLORS.primary} name="Місткість" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="occupancy" fill={COLORS.warning} name="Заповненість" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Status Distribution Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Статус укриттів
              </CardTitle>
              <CardDescription>Розподіл укриттів за поточним статусом</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: { label: "Кількість" },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                      labelLine={false}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {statusData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Type Distribution Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Типи укриттів
              </CardTitle>
              <CardDescription>Розподіл укриттів за типами</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  count: { label: "Кількість", color: COLORS.primary },
                  capacity: { label: "Місткість", color: COLORS.secondary },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={typeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} />
                    <YAxis fontSize={12} tickLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="count" fill={COLORS.primary} name="Кількість" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Occupancy Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Заповненість протягом доби
              </CardTitle>
              <CardDescription>Прогнозована динаміка заповненості укриттів</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  occupancy: { label: "Заповненість", color: COLORS.primary },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={occupancyTrend}>
                    <defs>
                      <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="hour" 
                      fontSize={12} 
                      tickLine={false}
                      interval={3}
                    />
                    <YAxis fontSize={12} tickLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area 
                      type="monotone" 
                      dataKey="occupancy" 
                      stroke={COLORS.primary}
                      strokeWidth={2}
                      fill="url(#colorOccupancy)"
                      name="Заповненість"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Utilized Shelters */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Найбільш завантажені укриття
            </CardTitle>
            <CardDescription>Топ-5 укриттів за рівнем використання</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topShelters.map((shelter, index) => (
                <div key={shelter.name} className="flex items-center gap-4">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                    index === 0 ? "bg-amber-500 text-white" :
                    index === 1 ? "bg-slate-400 text-white" :
                    index === 2 ? "bg-amber-700 text-white" :
                    "bg-muted text-muted-foreground"
                  )}>
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium truncate">{shelter.name}</span>
                      <span className={cn(
                        "text-sm font-semibold",
                        shelter.utilization > 90 ? "text-red-600" :
                        shelter.utilization > 70 ? "text-amber-600" :
                        "text-emerald-600"
                      )}>
                        {shelter.utilization}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all",
                          shelter.utilization > 90 ? "bg-red-500" :
                          shelter.utilization > 70 ? "bg-amber-500" :
                          "bg-emerald-500"
                        )}
                        style={{ width: `${shelter.utilization}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
                      <span>{shelter.district}</span>
                      <span>{shelter.occupancy} / {shelter.capacity} осіб</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
