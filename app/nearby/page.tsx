"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { 
  Navigation, 
  Locate, 
  MapPin, 
  Users, 
  Clock,
  ArrowRight,
  Loader2,
  AlertCircle,
  RefreshCw,
  Accessibility,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SiteHeader } from "@/components/site-header";
import { shelters, statusColors, statusLabels, shelterTypes } from "@/lib/shelters-data";
import { cn } from "@/lib/utils";

interface Location {
  latitude: number;
  longitude: number;
}

interface ShelterWithDistance {
  shelter: typeof shelters[0];
  distance: number;
  walkingTime: number;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} м`;
  }
  return `${km.toFixed(1)} км`;
}

function formatWalkingTime(minutes: number): string {
  if (minutes < 60) {
    return `${Math.round(minutes)} хв`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return `${hours} год ${mins} хв`;
}

export default function NearbyPage() {
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nearbyShelters, setNearbyShelters] = useState<ShelterWithDistance[]>([]);
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [onlyAccessible, setOnlyAccessible] = useState(false);

  const getLocation = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Геолокація не підтримується вашим браузером");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError("Доступ до геолокації заборонено. Надайте дозвіл у налаштуваннях браузера.");
            break;
          case err.POSITION_UNAVAILABLE:
            setError("Інформація про місцезнаходження недоступна.");
            break;
          case err.TIMEOUT:
            setError("Час очікування визначення місцезнаходження минув.");
            break;
          default:
            setError("Не вдалося визначити місцезнаходження.");
        }
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, []);

  // Calculate distances when location changes
  useEffect(() => {
    if (!location) {
      setNearbyShelters([]);
      return;
    }

    let filtered = shelters;
    
    if (onlyOpen) {
      filtered = filtered.filter((s) => s.status === "open");
    }
    
    if (onlyAccessible) {
      filtered = filtered.filter((s) => s.accessibility.wheelchairAccessible);
    }

    const withDistances: ShelterWithDistance[] = filtered
      .map((shelter) => {
        const distance = calculateDistance(
          location.latitude,
          location.longitude,
          shelter.latitude,
          shelter.longitude
        );
        // Average walking speed: 5 km/h
        const walkingTime = (distance / 5) * 60;
        return { shelter, distance, walkingTime };
      })
      .sort((a, b) => a.distance - b.distance);

    setNearbyShelters(withDistances);
  }, [location, onlyOpen, onlyAccessible]);

  const handleGetDirections = (shelter: typeof shelters[0]) => {
    if (!location) return;
    window.open(
      `https://www.google.com/maps/dir/${location.latitude},${location.longitude}/${shelter.latitude},${shelter.longitude}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Укриття поблизу</h1>
            <p className="text-muted-foreground mt-1">
              Знайдіть найближчі укриття до вашого місцезнаходження
            </p>
          </div>
          <Button 
            onClick={getLocation} 
            disabled={loading}
            size="lg"
            className="gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Визначення...
              </>
            ) : location ? (
              <>
                <RefreshCw className="h-5 w-5" />
                Оновити локацію
              </>
            ) : (
              <>
                <Locate className="h-5 w-5" />
                Визначити моє місце
              </>
            )}
          </Button>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Помилка</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Location Found */}
        {location && (
          <Card className="mb-6 border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Ваше місцезнаходження визначено</p>
                  <p className="text-sm text-muted-foreground">
                    Координати: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        {location && (
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyOpen}
                    onChange={(e) => setOnlyOpen(e.target.checked)}
                    className="w-4 h-4 rounded border-input"
                  />
                  <span className="text-sm">Тільки відкриті</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyAccessible}
                    onChange={(e) => setOnlyAccessible(e.target.checked)}
                    className="w-4 h-4 rounded border-input"
                  />
                  <Accessibility className="h-4 w-4" />
                  <span className="text-sm">Для людей з інвалідністю</span>
                </label>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Location State */}
        {!location && !loading && !error && (
          <Card className="mb-6">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Locate className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Визначте своє місцезнаходження</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Натисніть кнопку вище, щоб дозволити доступ до геолокації та знайти найближчі укриття
              </p>
              <Button onClick={getLocation} size="lg" className="gap-2">
                <Locate className="h-5 w-5" />
                Визначити моє місце
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Shelters List */}
        {location && nearbyShelters.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Знайдено {nearbyShelters.length} укриттів
              </h2>
            </div>
            
            {nearbyShelters.map(({ shelter, distance, walkingTime }, index) => {
              const statusColor = statusColors[shelter.status];
              const statusLabel = statusLabels[shelter.status];
              const shelterType = shelterTypes.find((t) => t.id === shelter.type);
              const occupancyPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);
              const isNearest = index === 0;

              return (
                <Card 
                  key={shelter.id} 
                  className={cn(
                    "transition-all hover:shadow-md",
                    isNearest && "border-primary ring-1 ring-primary/20"
                  )}
                >
                  <CardContent className="pt-6">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                      {/* Left: Main Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            {isNearest && (
                              <Badge className="bg-primary text-primary-foreground">
                                Найближче
                              </Badge>
                            )}
                            <Badge variant="outline">{shelterType?.nameUk}</Badge>
                            <Badge className={cn(statusColor.bg, statusColor.text, "border-0")}>
                              <span className={cn("w-2 h-2 rounded-full mr-1.5", statusColor.dot)} />
                              {statusLabel.uk}
                            </Badge>
                          </div>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-1">{shelter.nameUk}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{shelter.addressUk}</p>
                        
                        {/* Capacity Bar */}
                        <div className="space-y-1 mb-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Заповненість</span>
                            <span className="font-medium">
                              {shelter.currentOccupancy} / {shelter.capacity}
                            </span>
                          </div>
                          <Progress 
                            value={occupancyPercent} 
                            className={cn(
                              "h-2",
                              occupancyPercent > 90 ? "[&>div]:bg-red-500" :
                              occupancyPercent > 70 ? "[&>div]:bg-amber-500" :
                              "[&>div]:bg-emerald-500"
                            )}
                          />
                        </div>

                        {/* Quick Info */}
                        <div className="flex flex-wrap gap-3 text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{shelter.openingHours}</span>
                          </div>
                          {shelter.accessibility.wheelchairAccessible && (
                            <div className="flex items-center gap-1 text-emerald-600">
                              <Accessibility className="h-4 w-4" />
                              <span>Доступний</span>
                            </div>
                          )}
                          {shelter.contact.phone && (
                            <a 
                              href={`tel:${shelter.contact.phone}`}
                              className="flex items-center gap-1 text-primary hover:underline"
                            >
                              <Phone className="h-4 w-4" />
                              <span>{shelter.contact.phone}</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Right: Distance & Actions */}
                      <div className="flex flex-col items-end gap-3 shrink-0">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">
                            {formatDistance(distance)}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1 justify-end">
                            <Navigation className="h-3.5 w-3.5" />
                            {formatWalkingTime(walkingTime)} пішки
                          </p>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleGetDirections(shelter)}
                            className="gap-1"
                          >
                            <Navigation className="h-4 w-4" />
                            Маршрут
                          </Button>
                          <Link href={`/shelter/${shelter.id}`}>
                            <Button size="sm" className="gap-1">
                              Деталі
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* No Results */}
        {location && nearbyShelters.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Укриття не знайдено</h3>
              <p className="text-muted-foreground">
                Спробуйте змінити фільтри або оновити місцезнаходження
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
