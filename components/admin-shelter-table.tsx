"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Edit2, Search, ChevronUp, ChevronDown } from "lucide-react";
import { useShelterStore } from "@/lib/shelter-store";
import {
  statusColors,
  statusLabels,
  shelterTypes,
  type ShelterStatus,
} from "@/lib/shelters-data";
import { cn } from "@/lib/utils";

type SortField = "name" | "status" | "capacity" | "occupancy";
type SortDirection = "asc" | "desc";

interface AdminShelterTableProps {
  onEdit: (id: string) => void;
  editingId: string | null;
}

export function AdminShelterTable({ onEdit, editingId }: AdminShelterTableProps) {
  const { shelters } = useShelterStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShelterStatus | "all">("all");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  // Filter shelters
  const filteredShelters = shelters.filter((shelter) => {
    const matchesSearch =
      shelter.nameUk.toLowerCase().includes(search.toLowerCase()) ||
      shelter.addressUk.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || shelter.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort shelters
  const sortedShelters = [...filteredShelters].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "name":
        comparison = a.nameUk.localeCompare(b.nameUk, "uk");
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
      case "capacity":
        comparison = a.capacity - b.capacity;
        break;
      case "occupancy":
        const occA = a.currentOccupancy / a.capacity;
        const occB = b.currentOccupancy / b.capacity;
        comparison = occA - occB;
        break;
    }
    return sortDirection === "asc" ? comparison : -comparison;
  });

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? (
      <ChevronUp className="h-3 w-3" />
    ) : (
      <ChevronDown className="h-3 w-3" />
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Пошук за назвою або адресою..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value as ShelterStatus | "all")}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Всі статуси" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Всі статуси</SelectItem>
              <SelectItem value="open">{statusLabels.open.uk}</SelectItem>
              <SelectItem value="closed">{statusLabels.closed.uk}</SelectItem>
              <SelectItem value="maintenance">{statusLabels.maintenance.uk}</SelectItem>
              <SelectItem value="full">{statusLabels.full.uk}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button
                  onClick={() => toggleSort("name")}
                  className="flex items-center gap-1 hover:text-foreground"
                >
                  Назва
                  <SortIcon field="name" />
                </button>
              </TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("status")}
                  className="flex items-center gap-1 hover:text-foreground"
                >
                  Статус
                  <SortIcon field="status" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("capacity")}
                  className="flex items-center gap-1 hover:text-foreground"
                >
                  Місткість
                  <SortIcon field="capacity" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("occupancy")}
                  className="flex items-center gap-1 hover:text-foreground"
                >
                  Заповненість
                  <SortIcon field="occupancy" />
                </button>
              </TableHead>
              <TableHead className="w-[80px]">Дії</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedShelters.map((shelter) => {
              const statusColor = statusColors[shelter.status];
              const occupancyPercent = Math.round(
                (shelter.currentOccupancy / shelter.capacity) * 100
              );
              const shelterType = shelterTypes.find((t) => t.id === shelter.type);
              const isEditing = editingId === shelter.id;

              return (
                <TableRow
                  key={shelter.id}
                  className={cn(isEditing && "bg-primary/5")}
                >
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{shelter.nameUk}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                        {shelter.addressUk}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs bg-secondary px-2 py-0.5 rounded">
                      {shelterType?.nameUk}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium",
                        statusColor.bg,
                        statusColor.text
                      )}
                    >
                      <span className={cn("w-1.5 h-1.5 rounded-full", statusColor.dot)} />
                      {statusLabels[shelter.status].uk}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{shelter.capacity}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            occupancyPercent >= 90
                              ? "bg-red-500"
                              : occupancyPercent >= 70
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                          )}
                          style={{ width: `${occupancyPercent}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-10">
                        {occupancyPercent}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant={isEditing ? "default" : "ghost"}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(shelter.id)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Results count */}
      <div className="p-4 border-t border-border text-sm text-muted-foreground">
        Показано {sortedShelters.length} з {shelters.length} укриттів
      </div>
    </div>
  );
}
