"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Clock, 
  Users, 
  Star, 
  Navigation,
  Accessibility,
  Wifi,
  Droplets,
  Heart,
  ThumbsUp,
  Share2,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/site-header";
import { shelters, statusColors, statusLabels, shelterTypes } from "@/lib/shelters-data";
import { getReviewsForShelter, getAverageRating, getReviewCount } from "@/lib/reviews-data";
import { cn } from "@/lib/utils";

const amenityIcons: Record<string, React.ElementType> = {
  "WiFi": Wifi,
  "Water supply": Droplets,
  "Водопостачання": Droplets,
};

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const sizeClass = size === "lg" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            sizeClass,
            star <= rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
          )}
        />
      ))}
    </div>
  );
}

export default function ShelterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const shelter = shelters.find((s) => s.id === id);

  if (!shelter) {
    notFound();
  }

  const reviews = getReviewsForShelter(shelter.id);
  const averageRating = getAverageRating(shelter.id);
  const reviewCount = getReviewCount(shelter.id);
  const occupancyPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);
  const shelterType = shelterTypes.find((t) => t.id === shelter.type);
  const statusColor = statusColors[shelter.status];
  const statusLabel = statusLabels[shelter.status];

  const handleGetDirections = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${shelter.latitude},${shelter.longitude}`,
      "_blank"
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: shelter.nameUk,
        text: `Укриття: ${shelter.nameUk} - ${shelter.addressUk}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="container mx-auto px-4 py-6">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Назад до карти</span>
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline">{shelterType?.nameUk}</Badge>
                      <Badge className={cn(statusColor.bg, statusColor.text, "border-0")}>
                        <span className={cn("w-2 h-2 rounded-full mr-1.5", statusColor.dot)} />
                        {statusLabel.uk}
                      </Badge>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-balance">{shelter.nameUk}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{shelter.addressUk}</span>
                    </div>
                    {reviewCount > 0 && (
                      <div className="flex items-center gap-2">
                        <StarRating rating={Math.round(averageRating)} size="sm" />
                        <span className="font-medium">{averageRating}</span>
                        <span className="text-muted-foreground">({reviewCount} відгуків)</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <Button onClick={handleGetDirections} className="gap-2">
                    <Navigation className="h-4 w-4" />
                    Прокласти маршрут
                  </Button>
                  {shelter.contact.phone && (
                    <Button variant="outline" className="gap-2" asChild>
                      <a href={`tel:${shelter.contact.phone}`}>
                        <Phone className="h-4 w-4" />
                        Зателефонувати
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Capacity Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Місткість та заповненість
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Поточна заповненість</span>
                  <span className="font-semibold text-lg">
                    {shelter.currentOccupancy} / {shelter.capacity} осіб
                  </span>
                </div>
                <Progress 
                  value={occupancyPercent} 
                  className={cn(
                    "h-3",
                    occupancyPercent > 90 ? "[&>div]:bg-red-500" :
                    occupancyPercent > 70 ? "[&>div]:bg-amber-500" :
                    "[&>div]:bg-emerald-500"
                  )}
                />
                <div className="flex items-center justify-between text-sm">
                  <span className={cn(
                    occupancyPercent > 90 ? "text-red-600" :
                    occupancyPercent > 70 ? "text-amber-600" :
                    "text-emerald-600"
                  )}>
                    {occupancyPercent}% заповнено
                  </span>
                  <span className="text-muted-foreground">
                    Вільно: {shelter.capacity - shelter.currentOccupancy} місць
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Accessibility Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Accessibility className="h-5 w-5" />
                  Доступність
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    {shelter.accessibility.wheelchairAccessible ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                    <span className={cn(
                      !shelter.accessibility.wheelchairAccessible && "text-muted-foreground"
                    )}>
                      Для візків
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    {shelter.accessibility.hasElevator ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                    <span className={cn(
                      !shelter.accessibility.hasElevator && "text-muted-foreground"
                    )}>
                      Ліфт
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    {shelter.accessibility.hasRamp ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                    <span className={cn(
                      !shelter.accessibility.hasRamp && "text-muted-foreground"
                    )}>
                      Пандус
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities Card */}
            <Card>
              <CardHeader>
                <CardTitle>Зручності</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {shelter.amenitiesUk.map((amenity) => {
                    const IconComponent = amenityIcons[amenity];
                    return (
                      <Badge key={amenity} variant="secondary" className="gap-1.5 py-1.5 px-3">
                        {IconComponent && <IconComponent className="h-3.5 w-3.5" />}
                        {amenity}
                      </Badge>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Reviews Card */}
            <Card>
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle>Відгуки ({reviewCount})</CardTitle>
                {reviewCount > 0 && (
                  <div className="flex items-center gap-2">
                    <StarRating rating={Math.round(averageRating)} size="lg" />
                    <span className="text-xl font-bold">{averageRating}</span>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="p-4 rounded-lg bg-muted/50 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <span className="text-sm font-medium text-primary">
                                {review.author.charAt(0)}
                              </span>
                            </div>
                            <span className="font-medium">{review.author}</span>
                          </div>
                          <StarRating rating={review.rating} />
                        </div>
                        <p className="text-muted-foreground">{review.commentUk}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>
                            {new Date(review.timestamp).toLocaleDateString("uk-UA", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                          <button className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                            <ThumbsUp className="h-3.5 w-3.5" />
                            <span>{review.helpful}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <AlertTriangle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Поки що немає відгуків</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info Card */}
            <Card>
              <CardHeader>
                <CardTitle>Інформація</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Години роботи</p>
                    <p className="text-muted-foreground">{shelter.openingHours}</p>
                  </div>
                </div>
                {shelter.contact.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Телефон</p>
                      <a href={`tel:${shelter.contact.phone}`} className="text-primary hover:underline">
                        {shelter.contact.phone}
                      </a>
                    </div>
                  </div>
                )}
                {shelter.contact.manager && (
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Відповідальна особа</p>
                      <p className="text-muted-foreground">{shelter.contact.manager}</p>
                    </div>
                  </div>
                )}
                <Separator />
                <div className="text-sm text-muted-foreground">
                  Оновлено:{" "}
                  {new Date(shelter.lastUpdated).toLocaleDateString("uk-UA", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Mini Map Card */}
            <Card>
              <CardHeader>
                <CardTitle>Розташування</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video rounded-lg bg-muted overflow-hidden relative">
                  <iframe
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${shelter.longitude - 0.005},${shelter.latitude - 0.003},${shelter.longitude + 0.005},${shelter.latitude + 0.003}&layer=mapnik&marker=${shelter.latitude},${shelter.longitude}`}
                    className="w-full h-full border-0"
                    title="Карта розташування"
                  />
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-3 gap-2"
                  onClick={handleGetDirections}
                >
                  <Navigation className="h-4 w-4" />
                  Відкрити в Google Maps
                </Button>
              </CardContent>
            </Card>

            {/* Nearby Shelters */}
            <Card>
              <CardHeader>
                <CardTitle>Поблизу</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {shelters
                    .filter((s) => s.id !== shelter.id && s.district === shelter.district)
                    .slice(0, 3)
                    .map((nearby) => (
                      <Link
                        key={nearby.id}
                        href={`/shelter/${nearby.id}`}
                        className="block p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm">{nearby.nameUk}</span>
                          <Badge 
                            variant="outline" 
                            className={cn(
                              "text-xs",
                              statusColors[nearby.status].text
                            )}
                          >
                            {statusLabels[nearby.status].uk}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{nearby.addressUk}</p>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
