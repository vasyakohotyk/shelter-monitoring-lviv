"use client";

import { Search, X, Filter, Accessibility } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useShelterStore } from "@/lib/shelter-store";
import { districts, shelterTypes, statusLabels, type ShelterStatus, type ShelterType } from "@/lib/shelters-data";

const statusOptions: { id: ShelterStatus | "all"; name: string; nameUk: string }[] = [
  { id: "all", name: "All Statuses", nameUk: "Всі статуси" },
  { id: "open", name: statusLabels.open.en, nameUk: statusLabels.open.uk },
  { id: "closed", name: statusLabels.closed.en, nameUk: statusLabels.closed.uk },
  { id: "maintenance", name: statusLabels.maintenance.en, nameUk: statusLabels.maintenance.uk },
  { id: "full", name: statusLabels.full.en, nameUk: statusLabels.full.uk },
];

export function ShelterFilters() {
  const { filters, setFilters, resetFilters, getFilteredShelters } = useShelterStore();
  const filteredCount = getFilteredShelters().length;

  const hasActiveFilters =
    filters.search ||
    filters.district !== "all" ||
    filters.type !== "all" ||
    filters.status !== "all" ||
    filters.accessibleOnly;

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium text-sm">Фільтри</span>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-8 text-xs"
          >
            <X className="h-3 w-3 mr-1" />
            Скинути
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Пошук укриттів..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          className="pl-9"
        />
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* District */}
        <Select
          value={filters.district}
          onValueChange={(value) => setFilters({ district: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Район" />
          </SelectTrigger>
          <SelectContent>
            {districts.map((district) => (
              <SelectItem key={district.id} value={district.id}>
                {district.nameUk}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Type */}
        <Select
          value={filters.type}
          onValueChange={(value) => setFilters({ type: value as ShelterType | "all" })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Тип" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Всі типи</SelectItem>
            {shelterTypes.map((type) => (
              <SelectItem key={type.id} value={type.id}>
                {type.nameUk}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status */}
        <Select
          value={filters.status}
          onValueChange={(value) => setFilters({ status: value as ShelterStatus | "all" })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Статус" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((status) => (
              <SelectItem key={status.id} value={status.id}>
                {status.nameUk}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Accessibility toggle */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-2">
          <Accessibility className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="accessible" className="text-sm cursor-pointer">
            Доступні для людей з інвалідністю
          </Label>
        </div>
        <Switch
          id="accessible"
          checked={filters.accessibleOnly}
          onCheckedChange={(checked) => setFilters({ accessibleOnly: checked })}
        />
      </div>

      {/* Results count */}
      <div className="text-sm text-muted-foreground pt-2 border-t border-border">
        Знайдено укриттів: <span className="font-semibold text-foreground">{filteredCount}</span>
      </div>
    </div>
  );
}
