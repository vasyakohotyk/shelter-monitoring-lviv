"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertTriangle, 
  Shield, 
  ShieldAlert,
  RefreshCw,
  Bell,
  BellOff,
  Radio,
  Clock,
  MapPin,
  Info,
  Volume2,
  VolumeX,
  Siren,
  Building,
  Filter,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { alerts as localAlerts, severityColors, type AlertType, type AlertSeverity } from "@/lib/alerts-data";
import { shelters } from "@/lib/shelters-data";

interface AlertData {
  type: string;
  typeLabel: string;
  lastUpdate: string;
}

interface RegionAlert {
  regionId: string;
  regionName: string;
  regionEngName: string;
  lastUpdate: string;
  hasAlert: boolean;
  alerts: AlertData[];
}

interface AlertsResponse {
  success: boolean;
  isDemo: boolean;
  lastUpdate: string;
  alertsCount: number;
  alerts: RegionAlert[];
}

interface LvivAlertResponse {
  success: boolean;
  isDemo: boolean;
  regionName: string;
  isUnderAlert: boolean;
  lastUpdate: string;
  alerts: AlertData[];
}

const alertTypeConfig: Record<AlertType, { icon: React.ElementType; label: string }> = {
  "air-raid": { icon: Siren, label: "Повітряна тривога" },
  "shelter-update": { icon: Building, label: "Оновлення укриття" },
  "emergency": { icon: AlertTriangle, label: "Надзвичайна ситуація" },
  "info": { icon: Info, label: "Інформація" },
};

function formatRelativeTime(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return "щойно";
  if (minutes < 60) return `${minutes} хв тому`;
  if (hours < 24) return `${hours} год тому`;
  return `${days} дн тому`;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<RegionAlert[]>([]);
  const [lvivAlert, setLvivAlert] = useState<LvivAlertResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isDemo, setIsDemo] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [activeTab, setActiveTab] = useState<"map" | "list">("map");
  const [filterSeverity, setFilterSeverity] = useState<AlertSeverity | "all">("all");
  const [filterType, setFilterType] = useState<AlertType | "all">("all");

  const fetchAlerts = useCallback(async () => {
    try {
      const [alertsRes, lvivRes] = await Promise.all([
        fetch("/api/alerts"),
        fetch("/api/alerts/lviv"),
      ]);

      const alertsData: AlertsResponse = await alertsRes.json();
      const lvivData: LvivAlertResponse = await lvivRes.json();

      if (alertsData.success) {
        setAlerts(alertsData.alerts);
        setIsDemo(alertsData.isDemo);
      }

      if (lvivData.success) {
        setLvivAlert(lvivData);
      }

      setLastUpdate(new Date());
    } catch (error) {
      console.error("Failed to fetch alerts:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlerts();

    if (autoRefresh) {
      const interval = setInterval(fetchAlerts, 30000);
      return () => clearInterval(interval);
    }
  }, [fetchAlerts, autoRefresh]);

  const activeAlertRegions = alerts.filter((r) => r.hasAlert);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("uk-UA", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Filter local alerts
  const filteredLocalAlerts = localAlerts.filter((alert) => {
    if (filterSeverity !== "all" && alert.severity !== filterSeverity) return false;
    if (filterType !== "all" && alert.type !== filterType) return false;
    return true;
  });

  const getRelatedShelter = (shelterId?: string) => {
    if (!shelterId) return null;
    return shelters.find((s) => s.id === shelterId);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container mx-auto px-4 py-6">
        {/* Lviv Alert Banner */}
        <div
          className={cn(
            "mb-6 p-4 rounded-lg border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
            lvivAlert?.isUnderAlert
              ? "bg-destructive/10 border-destructive"
              : "bg-green-500/10 border-green-500"
          )}
        >
          <div className="flex items-center gap-3">
            {lvivAlert?.isUnderAlert ? (
              <div className="shrink-0 w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center animate-pulse">
                <ShieldAlert className="h-6 w-6 text-destructive" />
              </div>
            ) : (
              <div className="shrink-0 w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <Shield className="h-6 w-6 text-green-500" />
              </div>
            )}
            <div>
              <h2 className={cn(
                "text-lg font-bold",
                lvivAlert?.isUnderAlert ? "text-destructive" : "text-green-600"
              )}>
                {lvivAlert?.isUnderAlert ? "УВАГА! ПОВІТРЯНА ТРИВОГА" : "Відбій тривоги у Львові"}
              </h2>
              <p className="text-sm text-muted-foreground">
                Львівська область • Оновлено: {lastUpdate ? formatTime(lastUpdate) : "Завантаження..."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {isDemo && (
              <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500">
                <Info className="h-3 w-3 mr-1" />
                Демо-режим
              </Badge>
            )}
            {lvivAlert?.isUnderAlert && (
              <Badge variant="destructive" className="animate-pulse">
                <Siren className="h-3 w-3 mr-1" />
                {lvivAlert.alerts[0]?.typeLabel || "Тривога"}
              </Badge>
            )}
            <Link href="/">
              <Button variant={lvivAlert?.isUnderAlert ? "destructive" : "default"} size="sm">
                <Shield className="h-4 w-4 mr-2" />
                Знайти укриття
              </Button>
            </Link>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchAlerts}
            disabled={isLoading}
          >
            <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
            Оновити
          </Button>
          <Button
            variant={autoRefresh ? "default" : "outline"}
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <Radio className="h-4 w-4 mr-2" />
            {autoRefresh ? "Авто: ON" : "Авто: OFF"}
          </Button>
          <Button
            variant={notificationsEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          >
            {notificationsEnabled ? (
              <Bell className="h-4 w-4 mr-2" />
            ) : (
              <BellOff className="h-4 w-4 mr-2" />
            )}
            Сповіщення
          </Button>
          <Button
            variant={soundEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 mr-2" />
            ) : (
              <VolumeX className="h-4 w-4 mr-2" />
            )}
            Звук
          </Button>
          <div className="ml-auto">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "map" | "list")}>
              <TabsList>
                <TabsTrigger value="map">Карта</TabsTrigger>
                <TabsTrigger value="list">Список</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {activeTab === "map" ? (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Ukraine Map */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Карта тривог України
                </CardTitle>
                <CardDescription>
                  Області з активними тривогами позначені червоним. Дані оновлюються кожні 30 секунд.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[4/3] bg-muted/30 rounded-lg overflow-hidden border">
                  <iframe 
                    src="https://alerts.in.ua/?embed" 
                    className="w-full h-full border-0"
                    title="Мапа повітряних тривог України"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Дані: alerts.in.ua (офіційне джерело)</span>
                  <a 
                    href="https://alerts.in.ua" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    Відкрити повну версію
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Stats & Active Alerts */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3">
                <Card className={cn(
                  "border-2",
                  activeAlertRegions.length > 0 ? "border-destructive/50 bg-destructive/5" : "border-green-500/50 bg-green-500/5"
                )}>
                  <CardContent className="p-4 text-center">
                    <div className={cn(
                      "text-3xl font-bold",
                      activeAlertRegions.length > 0 ? "text-destructive" : "text-green-500"
                    )}>
                      {activeAlertRegions.length}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Під тривогою
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-green-500/50 bg-green-500/5">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-green-500">
                      {27 - activeAlertRegions.length}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Безпечно
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                    Активні тривоги
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {activeAlertRegions.length === 0 ? (
                    <div className="text-center py-6 text-muted-foreground">
                      <Shield className="h-10 w-10 mx-auto mb-2 text-green-500" />
                      <p className="font-medium text-green-600">Тривог немає</p>
                      <p className="text-xs mt-1">Всі області в безпеці</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[280px] overflow-y-auto">
                      {activeAlertRegions.map((region) => (
                        <div
                          key={region.regionId}
                          className="p-3 rounded-lg bg-destructive/10 border border-destructive/30"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-medium text-sm truncate">{region.regionName}</p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {region.alerts.map((alert, idx) => (
                                  <Badge key={idx} variant="destructive" className="text-xs">
                                    {alert.typeLabel}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                              <Clock className="h-3 w-3" />
                              {formatRelativeTime(region.lastUpdate)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Оновлено:</span>
                    <span className="font-medium font-mono">
                      {lastUpdate ? formatTime(lastUpdate) : "—"}
                    </span>
                  </div>
                  {isDemo && (
                    <div className="mt-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
                      <p className="text-xs text-amber-700">
                        <Info className="h-3 w-3 inline mr-1" />
                        Демо-режим. Для реальних даних додайте ALERTS_API_TOKEN від{" "}
                        <a
                          href="https://alerts.in.ua"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-medium hover:text-amber-800"
                        >
                          alerts.in.ua
                        </a>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          /* List View */
          <div className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Фільтри:</span>
                  </div>
                  <Tabs value={filterSeverity} onValueChange={(v) => setFilterSeverity(v as AlertSeverity | "all")} className="w-full sm:w-auto">
                    <TabsList>
                      <TabsTrigger value="all">Всі</TabsTrigger>
                      <TabsTrigger value="critical" className="text-red-600">Критичні</TabsTrigger>
                      <TabsTrigger value="warning" className="text-amber-600">Попередження</TabsTrigger>
                      <TabsTrigger value="info" className="text-sky-600">Інфо</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <Tabs value={filterType} onValueChange={(v) => setFilterType(v as AlertType | "all")} className="w-full sm:w-auto">
                    <TabsList>
                      <TabsTrigger value="all">Всі типи</TabsTrigger>
                      <TabsTrigger value="air-raid">Тривоги</TabsTrigger>
                      <TabsTrigger value="shelter-update">Укриття</TabsTrigger>
                      <TabsTrigger value="emergency">НС</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardContent>
            </Card>

            {/* Alerts List */}
            <div className="space-y-4">
              {filteredLocalAlerts.length > 0 ? (
                filteredLocalAlerts.map((alert) => {
                  const typeConfig = alertTypeConfig[alert.type];
                  const colors = severityColors[alert.severity];
                  const relatedShelter = getRelatedShelter(alert.relatedShelterId);
                  const IconComponent = typeConfig.icon;

                  return (
                    <Card 
                      key={alert.id} 
                      className={cn(
                        "transition-all",
                        alert.isActive && colors.border,
                        !alert.isActive && "opacity-60"
                      )}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className={cn(
                            "shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
                            colors.bg
                          )}>
                            <IconComponent className={cn("h-5 w-5", colors.icon)} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h3 className="font-semibold">{alert.titleUk}</h3>
                                  {!alert.isActive && (
                                    <Badge variant="outline" className="text-xs">Завершено</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {alert.messageUk}
                                </p>
                              </div>
                              <Badge variant="secondary" className="shrink-0">
                                {typeConfig.label}
                              </Badge>
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-3 mt-3">
                              <span className="text-xs text-muted-foreground">
                                {formatRelativeTime(alert.timestamp)}
                              </span>
                              
                              {alert.affectedDistricts && (
                                <div className="flex items-center gap-1">
                                  <span className="text-xs text-muted-foreground">Райони:</span>
                                  {alert.affectedDistricts.slice(0, 2).map((district) => (
                                    <Badge key={district} variant="outline" className="text-xs">
                                      {district}
                                    </Badge>
                                  ))}
                                  {alert.affectedDistricts.length > 2 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{alert.affectedDistricts.length - 2}
                                    </Badge>
                                  )}
                                </div>
                              )}
                              
                              {relatedShelter && (
                                <Link 
                                  href={`/shelter/${relatedShelter.id}`}
                                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                                >
                                  <Building className="h-3 w-3" />
                                  {relatedShelter.nameUk}
                                  <ExternalLink className="h-3 w-3" />
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              ) : (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Bell className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="font-semibold text-lg">Немає сповіщень</h3>
                    <p className="text-muted-foreground mt-1">
                      За вашими фільтрами не знайдено жодних сповіщень
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Safety Instructions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Правила поведінки під час тривоги
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                  Збережіть спокій
                </h4>
                <p className="text-sm text-muted-foreground">
                  Не панікуйте. Візьміть документи, телефон, воду та необхідні ліки.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                  Прямуйте до укриття
                </h4>
                <p className="text-sm text-muted-foreground">
                  Використовуйте найближче укриття. Уникайте вікон та зовнішніх стін.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                  Чекайте на відбій
                </h4>
                <p className="text-sm text-muted-foreground">
                  Залишайтесь в укритті до офіційного сигналу відбою тривоги.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
