"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Save, X, Edit3 } from "lucide-react";
import { useShelterStore } from "@/lib/shelter-store";
import {
  statusLabels,
  type Shelter,
  type ShelterStatus,
} from "@/lib/shelters-data";

interface AdminShelterEditorProps {
  shelter: Shelter | null | undefined;
  onClose: () => void;
}

export function AdminShelterEditor({ shelter, onClose }: AdminShelterEditorProps) {
  const { updateShelter } = useShelterStore();
  
  const [status, setStatus] = useState<ShelterStatus>("open");
  const [currentOccupancy, setCurrentOccupancy] = useState(0);
  const [openingHours, setOpeningHours] = useState("");
  const [wheelchairAccessible, setWheelchairAccessible] = useState(false);
  const [hasElevator, setHasElevator] = useState(false);
  const [hasRamp, setHasRamp] = useState(false);
  const [phone, setPhone] = useState("");
  const [manager, setManager] = useState("");

  // Reset form when shelter changes
  useEffect(() => {
    if (shelter) {
      setStatus(shelter.status);
      setCurrentOccupancy(shelter.currentOccupancy);
      setOpeningHours(shelter.openingHours);
      setWheelchairAccessible(shelter.accessibility.wheelchairAccessible);
      setHasElevator(shelter.accessibility.hasElevator);
      setHasRamp(shelter.accessibility.hasRamp);
      setPhone(shelter.contact.phone || "");
      setManager(shelter.contact.manager || "");
    }
  }, [shelter]);

  const handleSave = () => {
    if (!shelter) return;

    updateShelter(shelter.id, {
      status,
      currentOccupancy,
      openingHours,
      accessibility: {
        wheelchairAccessible,
        hasElevator,
        hasRamp,
      },
      contact: {
        phone: phone || undefined,
        manager: manager || undefined,
      },
    });

    onClose();
  };

  if (!shelter) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Edit3 className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="font-medium text-lg mb-2">Редагування укриття</h3>
          <p className="text-sm text-muted-foreground">
            Виберіть укриття з таблиці для редагування
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold">{shelter.nameUk}</h3>
            <p className="text-sm text-muted-foreground">{shelter.addressUk}</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Form */}
      <div className="p-4 space-y-5">
        {/* Status */}
        <div className="space-y-2">
          <Label htmlFor="status">Статус</Label>
          <Select value={status} onValueChange={(value) => setStatus(value as ShelterStatus)}>
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="open">{statusLabels.open.uk}</SelectItem>
              <SelectItem value="closed">{statusLabels.closed.uk}</SelectItem>
              <SelectItem value="maintenance">{statusLabels.maintenance.uk}</SelectItem>
              <SelectItem value="full">{statusLabels.full.uk}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Current Occupancy */}
        <div className="space-y-2">
          <Label htmlFor="occupancy">
            Поточна заповненість (макс. {shelter.capacity})
          </Label>
          <Input
            id="occupancy"
            type="number"
            min={0}
            max={shelter.capacity}
            value={currentOccupancy}
            onChange={(e) => setCurrentOccupancy(Number(e.target.value))}
          />
        </div>

        {/* Opening Hours */}
        <div className="space-y-2">
          <Label htmlFor="hours">Години роботи</Label>
          <Input
            id="hours"
            value={openingHours}
            onChange={(e) => setOpeningHours(e.target.value)}
            placeholder="напр. 24/7 або 10:00 - 22:00"
          />
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <Label>Контактна інформація</Label>
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Телефон"
          />
          <Input
            value={manager}
            onChange={(e) => setManager(e.target.value)}
            placeholder="Відповідальна особа"
          />
        </div>

        {/* Accessibility */}
        <div className="space-y-3">
          <Label>Доступність</Label>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="wheelchair" className="font-normal cursor-pointer">
                Доступ для візків
              </Label>
              <Switch
                id="wheelchair"
                checked={wheelchairAccessible}
                onCheckedChange={setWheelchairAccessible}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="elevator" className="font-normal cursor-pointer">
                Ліфт
              </Label>
              <Switch
                id="elevator"
                checked={hasElevator}
                onCheckedChange={setHasElevator}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="ramp" className="font-normal cursor-pointer">
                Пандус
              </Label>
              <Switch
                id="ramp"
                checked={hasRamp}
                onCheckedChange={setHasRamp}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Скасувати
          </Button>
          <Button className="flex-1" onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Зберегти
          </Button>
        </div>
      </div>
    </div>
  );
}
