"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export interface HospitalLocation {
  name: string;
  days: string;
  lat: number;
  lng: number;
}

export default function HospitalsMap({
  hospitals,
}: {
  hospitals: HospitalLocation[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapInstance: import("leaflet").Map | null = null;
    let mounted = true;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (!mounted || !containerRef.current) return;

      // Prevent double initialization in React StrictMode
      if ((containerRef.current as HTMLDivElement & { _leaflet_id?: number })._leaflet_id) {
        return;
      }

      mapInstance = L.map(containerRef.current).setView([25.3176, 82.9739], 12);

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(mapInstance);

      const bounds = L.latLngBounds(hospitals.map((h) => [h.lat, h.lng]));
      if (bounds.isValid()) {
        mapInstance.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
      }

      setTimeout(() => {
        mapInstance?.invalidateSize();
      }, 250);

      hospitals.forEach((h) => {
        const marker = L.circleMarker([h.lat, h.lng], {
          radius: 9,
          fillColor: "#0a2240",
          color: "#0d7a72",
          weight: 3,
          opacity: 1,
          fillOpacity: 0.9,
        }).addTo(mapInstance!);

        marker.bindTooltip(
          `<strong style="color:#0a2240; font-weight:700; font-size:12px;">${h.name}</strong>`,
          {
            permanent: true,
            direction: "top",
            offset: [0, -10],
          }
        );

        marker.bindPopup(
          `<div style="font-family: sans-serif; min-width: 180px;">
            <strong style="color:#0a2240;">${h.name}</strong><br/>
            <span style="color:#0d7a72; font-size:12px;">${h.days}</span>
          </div>`
        );
      });
    }

    initMap();

    return () => {
      mounted = false;
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, [hospitals]);

  return (
    <div
      ref={containerRef}
      className="h-[380px] w-full rounded-xl border border-slate-200 bg-slate-100 sm:h-[440px]"
      aria-label="Interactive map of Dr. Ajay Kumar's affiliated hospitals"
    />
  );
}
