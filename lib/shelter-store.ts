"use client";

import { create } from "zustand";
import { shelters as initialShelters, type Shelter, type ShelterStatus, type ShelterType } from "./shelters-data";

interface ShelterStore {
  shelters: Shelter[];
  selectedShelterId: string | null;
  filters: {
    search: string;
    district: string;
    type: ShelterType | "all";
    status: ShelterStatus | "all";
    accessibleOnly: boolean;
  };
  setSelectedShelterId: (id: string | null) => void;
  setFilters: (filters: Partial<ShelterStore["filters"]>) => void;
  resetFilters: () => void;
  updateShelter: (id: string, updates: Partial<Shelter>) => void;
  getFilteredShelters: () => Shelter[];
}

const defaultFilters = {
  search: "",
  district: "all",
  type: "all" as const,
  status: "all" as const,
  accessibleOnly: false,
};

export const useShelterStore = create<ShelterStore>((set, get) => ({
  shelters: initialShelters,
  selectedShelterId: null,
  filters: defaultFilters,
  
  setSelectedShelterId: (id) => set({ selectedShelterId: id }),
  
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  
  resetFilters: () => set({ filters: defaultFilters }),
  
  updateShelter: (id, updates) =>
    set((state) => ({
      shelters: state.shelters.map((shelter) =>
        shelter.id === id
          ? { ...shelter, ...updates, lastUpdated: new Date().toISOString() }
          : shelter
      ),
    })),
  
  getFilteredShelters: () => {
    const { shelters, filters } = get();
    
    return shelters.filter((shelter) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          shelter.name.toLowerCase().includes(searchLower) ||
          shelter.nameUk.toLowerCase().includes(searchLower) ||
          shelter.address.toLowerCase().includes(searchLower) ||
          shelter.addressUk.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }
      
      // District filter
      if (filters.district !== "all" && shelter.district !== filters.district) {
        return false;
      }
      
      // Type filter
      if (filters.type !== "all" && shelter.type !== filters.type) {
        return false;
      }
      
      // Status filter
      if (filters.status !== "all" && shelter.status !== filters.status) {
        return false;
      }
      
      // Accessibility filter
      if (filters.accessibleOnly && !shelter.accessibility.wheelchairAccessible) {
        return false;
      }
      
      return true;
    });
  },
}));
