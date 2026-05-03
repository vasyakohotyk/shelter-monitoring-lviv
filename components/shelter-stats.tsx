"use client";

import { Shield, Users, CheckCircle, AlertTriangle } from "lucide-react";
import { useShelterStore } from "@/lib/shelter-store";

export function ShelterStats() {
  const { shelters } = useShelterStore();

  const totalShelters = shelters.length;
  const openShelters = shelters.filter((s) => s.status === "open").length;
  const totalCapacity = shelters.reduce((acc, s) => acc + s.capacity, 0);
  const currentOccupancy = shelters.reduce((acc, s) => acc + s.currentOccupancy, 0);
  const accessibleShelters = shelters.filter(
    (s) => s.accessibility.wheelchairAccessible
  ).length;

  const stats = [
    {
      label: "Всього укриттів",
      value: totalShelters,
      icon: Shield,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Відкрито зараз",
      value: openShelters,
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Загальна місткість",
      value: totalCapacity.toLocaleString(),
      icon: Users,
      color: "text-amber-600",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Поточна заповненість",
      value: currentOccupancy.toLocaleString(),
      icon: AlertTriangle,
      color: "text-orange-600",
      bgColor: "bg-orange-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-lg p-4"
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
