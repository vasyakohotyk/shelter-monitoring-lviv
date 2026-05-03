"use client";

import Link from "next/link";
import { MapPin, Users, Clock, ChevronRight, Accessibility, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShelterStore } from "@/lib/shelter-store";
import { statusColors, statusLabels, shelterTypes } from "@/lib/shelters-data";
import { cn } from "@/lib/utils";

export function ShelterList() {
  const { selectedShelterId, setSelectedShelterId, getFilteredShelters } = useShelterStore();
  const filteredShelters = getFilteredShelters();

  if (filteredShelters.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <MapPin className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="font-medium text-lg mb-2">Укриттів не знайдено</h3>
        <p className="text-sm text-muted-foreground">
          Спробуйте змінити параметри фільтрації
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 overflow-y-auto max-h-[600px] pr-1">
      {filteredShelters.map((shelter) => {
        const statusColor = statusColors[shelter.status];
        const occupancyPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);
        const isSelected = selectedShelterId === shelter.id;
        const shelterType = shelterTypes.find((t) => t.id === shelter.type);

        return (
          <button
            key={shelter.id}
            onClick={() => setSelectedShelterId(shelter.id)}
            className={cn(
              "w-full text-left p-4 rounded-lg border transition-all",
              "hover:border-primary/50 hover:shadow-sm",
              isSelected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm truncate">{shelter.nameUk}</h3>
                  {shelter.accessibility.wheelchairAccessible && (
                    <Accessibility className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
                  )}
                </div>
                
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{shelter.addressUk}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Status badge */}
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                      statusColor.bg,
                      statusColor.text
                    )}
                  >
                    <span className={cn("w-1.5 h-1.5 rounded-full", statusColor.dot)} />
                    {statusLabels[shelter.status].uk}
                  </span>

                  {/* Type badge */}
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-secondary text-secondary-foreground">
                    {shelterType?.nameUk}
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>
                      {shelter.currentOccupancy}/{shelter.capacity} ({occupancyPercent}%)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{shelter.openingHours}</span>
                  </div>
                </div>

                {/* Occupancy bar */}
                <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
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
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <Link
                  href={`/shelter/${shelter.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                >
                  Деталі
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
