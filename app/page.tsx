"use client";

import dynamic from "next/dynamic";
import { SiteHeader } from "@/components/site-header";
import { ShelterFilters } from "@/components/shelter-filters";
import { ShelterList } from "@/components/shelter-list";
import { ShelterDetails } from "@/components/shelter-details";
import { ShelterStats } from "@/components/shelter-stats";

// Load map dynamically to avoid SSR issues with Leaflet
const ShelterMap = dynamic(
  () => import("@/components/shelter-map").then((mod) => mod.ShelterMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[400px] rounded-lg bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Завантаження карти...</div>
      </div>
    ),
  }
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container mx-auto px-4 py-6">
        {/* Stats */}
        <div className="mb-6">
          <ShelterStats />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left sidebar - Filters and List */}
          <div className="lg:col-span-3 space-y-4">
            <ShelterFilters />
            <div className="bg-card border border-border rounded-lg p-4">
              <h2 className="font-semibold text-sm mb-4">Список укриттів</h2>
              <ShelterList />
            </div>
          </div>

          {/* Center - Map */}
          <div className="lg:col-span-6">
            <div className="bg-card border border-border rounded-lg p-4 h-[600px]">
              <ShelterMap />
            </div>
          </div>

          {/* Right sidebar - Details */}
          <div className="lg:col-span-3">
            <ShelterDetails />
          </div>
        </div>
      </main>
    </div>
  );
}
