"use client";

import {
  X,
  MapPin,
  Users,
  Clock,
  Phone,
  User,
  Accessibility,
  Navigation,
  Check,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShelterStore } from "@/lib/shelter-store";
import { statusColors, statusLabels, shelterTypes } from "@/lib/shelters-data";
import { cn } from "@/lib/utils";

export function ShelterDetails() {
  const { selectedShelterId, setSelectedShelterId, shelters } = useShelterStore();
  
  const shelter = shelters.find((s) => s.id === selectedShelterId);

  if (!shelter) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12 text-center">
        <MapPin className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="font-medium text-lg mb-2">Виберіть укриття</h3>
        <p className="text-sm text-muted-foreground">
          Натисніть на укриття на карті або у списку
        </p>
      </div>
    );
  }

  const statusColor = statusColors[shelter.status];
  const occupancyPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);
  const shelterType = shelterTypes.find((t) => t.id === shelter.type);
  const lastUpdated = new Date(shelter.lastUpdated);

  const openDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${shelter.latitude},${shelter.longitude}`;
    window.open(url, "_blank");
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h2 className="font-semibold text-lg leading-tight">{shelter.nameUk}</h2>
            <p className="text-sm text-muted-foreground mt-1">{shelter.name}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={() => setSelectedShelterId(null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3">
          {/* Status badge */}
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium",
              statusColor.bg,
              statusColor.text
            )}
          >
            <span className={cn("w-2 h-2 rounded-full", statusColor.dot)} />
            {statusLabels[shelter.status].uk}
          </span>

          {/* Type badge */}
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-sm bg-secondary text-secondary-foreground">
            {shelterType?.nameUk}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-5">
        {/* Address */}
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">{shelter.addressUk}</p>
            <p className="text-xs text-muted-foreground">{shelter.districtUk} район</p>
          </div>
        </div>

        {/* Capacity */}
        <div className="flex items-start gap-3">
          <Users className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium">Заповненість</p>
              <p className="text-sm">
                {shelter.currentOccupancy} / {shelter.capacity} осіб
              </p>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  occupancyPercent >= 90
                    ? "bg-red-500"
                    : occupancyPercent >= 70
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                )}
                style={{ width: `${occupancyPercent}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {occupancyPercent}% заповнено
            </p>
          </div>
        </div>

        {/* Hours */}
        <div className="flex items-start gap-3">
          <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">Години роботи</p>
            <p className="text-sm text-muted-foreground">{shelter.openingHours}</p>
          </div>
        </div>

        {/* Contact */}
        {(shelter.contact.phone || shelter.contact.manager) && (
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Контакти</p>
              {shelter.contact.phone && (
                <a
                  href={`tel:${shelter.contact.phone}`}
                  className="text-sm text-primary hover:underline"
                >
                  {shelter.contact.phone}
                </a>
              )}
              {shelter.contact.manager && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <User className="h-3 w-3" />
                  <span>{shelter.contact.manager}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Accessibility */}
        <div className="flex items-start gap-3">
          <Accessibility className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium mb-2">Доступність</p>
            <div className="space-y-1">
              <AccessibilityItem
                label="Доступ для візків"
                available={shelter.accessibility.wheelchairAccessible}
              />
              <AccessibilityItem
                label="Ліфт"
                available={shelter.accessibility.hasElevator}
              />
              <AccessibilityItem
                label="Пандус"
                available={shelter.accessibility.hasRamp}
              />
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div>
          <p className="text-sm font-medium mb-2">Зручності</p>
          <div className="flex flex-wrap gap-1.5">
            {shelter.amenitiesUk.map((amenity, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-0.5 rounded-md text-xs bg-secondary text-secondary-foreground"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Last updated */}
        <div className="pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Останнє оновлення:{" "}
            {lastUpdated.toLocaleDateString("uk-UA", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Actions */}
        <Button onClick={openDirections} className="w-full">
          <Navigation className="h-4 w-4 mr-2" />
          Прокласти маршрут
        </Button>
      </div>
    </div>
  );
}

function AccessibilityItem({ label, available }: { label: string; available: boolean }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {available ? (
        <Check className="h-4 w-4 text-emerald-600" />
      ) : (
        <AlertCircle className="h-4 w-4 text-muted-foreground" />
      )}
      <span className={available ? "text-foreground" : "text-muted-foreground"}>
        {label}
      </span>
    </div>
  );
}
