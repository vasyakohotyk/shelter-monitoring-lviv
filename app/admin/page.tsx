"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { AdminShelterTable } from "@/components/admin-shelter-table";
import { AdminShelterEditor } from "@/components/admin-shelter-editor";
import { ShelterStats } from "@/components/shelter-stats";
import { useShelterStore } from "@/lib/shelter-store";

export default function AdminPage() {
  const [editingShelterId, setEditingShelterId] = useState<string | null>(null);
  const { shelters } = useShelterStore();
  
  const editingShelter = editingShelterId 
    ? shelters.find((s) => s.id === editingShelterId) 
    : null;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Панель адміністратора</h1>
          <p className="text-muted-foreground">
            Керування укриттями та оновлення статусів
          </p>
        </div>

        {/* Stats */}
        <div className="mb-6">
          <ShelterStats />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Table */}
          <div className="lg:col-span-2">
            <AdminShelterTable 
              onEdit={setEditingShelterId}
              editingId={editingShelterId}
            />
          </div>

          {/* Editor */}
          <div className="lg:col-span-1">
            <AdminShelterEditor
              shelter={editingShelter}
              onClose={() => setEditingShelterId(null)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
