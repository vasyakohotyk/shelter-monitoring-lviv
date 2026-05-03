"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useShelterStore } from "@/lib/shelter-store";
import { statusColors, statusLabels, type Shelter } from "@/lib/shelters-data";

const LVIV_CENTER: [number, number] = [49.8397, 24.0297];
const DEFAULT_ZOOM = 13;

function getMarkerIcon(status: Shelter["status"]) {
  const colors = {
    open: "#10b981",
    closed: "#ef4444",
    maintenance: "#f59e0b",
    full: "#f97316",
  };
  
  const color = colors[status];
  
  const svgIcon = `
    <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C7.164 0 0 7.164 0 16c0 12 16 24 16 24s16-12 16-24c0-8.836-7.164-16-16-16z" fill="${color}"/>
      <circle cx="16" cy="16" r="8" fill="white"/>
      <path d="M12 14h8M12 18h8M16 12v8" stroke="${color}" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `;
  
  return L.divIcon({
    html: svgIcon,
    className: "custom-marker",
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40],
  });
}

export function ShelterMap() {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { selectedShelterId, setSelectedShelterId, getFilteredShelters } = useShelterStore();
  const filteredShelters = getFilteredShelters();

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapRef.current = L.map(containerRef.current, {
      center: LVIV_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update markers when filtered shelters change
  useEffect(() => {
    if (!mapRef.current) return;

    // Remove existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Add new markers
    filteredShelters.forEach((shelter) => {
      const marker = L.marker([shelter.latitude, shelter.longitude], {
        icon: getMarkerIcon(shelter.status),
      });

      const statusColor = statusColors[shelter.status];
      const occupancyPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);

      marker.bindPopup(`
        <div class="p-2 min-w-[200px]">
          <h3 class="font-semibold text-sm mb-1">${shelter.nameUk}</h3>
          <p class="text-xs text-gray-600 mb-2">${shelter.addressUk}</p>
          <div class="flex items-center gap-2 mb-2">
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${statusColor.bg} ${statusColor.text}">
              <span class="w-1.5 h-1.5 rounded-full ${statusColor.dot}"></span>
              ${statusLabels[shelter.status].uk}
            </span>
          </div>
          <div class="text-xs text-gray-600">
            <p>Місткість: ${shelter.currentOccupancy}/${shelter.capacity} (${occupancyPercent}%)</p>
          </div>
        </div>
      `);

      marker.on("click", () => {
        setSelectedShelterId(shelter.id);
      });

      marker.addTo(mapRef.current!);
      markersRef.current.push(marker);
    });
  }, [filteredShelters, setSelectedShelterId]);

  // Pan to selected shelter
  useEffect(() => {
    if (!mapRef.current || !selectedShelterId) return;

    const shelter = filteredShelters.find((s) => s.id === selectedShelterId);
    if (shelter) {
      mapRef.current.setView([shelter.latitude, shelter.longitude], 15, {
        animate: true,
      });
      
      // Open the popup for the selected marker
      const markerIndex = filteredShelters.findIndex((s) => s.id === selectedShelterId);
      if (markerIndex !== -1 && markersRef.current[markerIndex]) {
        markersRef.current[markerIndex].openPopup();
      }
    }
  }, [selectedShelterId, filteredShelters]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-[400px] rounded-lg overflow-hidden"
      style={{ background: "#e5e7eb" }}
    />
  );
}
