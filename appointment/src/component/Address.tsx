"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

type AddressMapModalProps = {
  open: boolean;
  address: string;
  onClose: () => void;
};

const IRAN_BOUNDS: [[number, number], [number, number]] = [
  [24.5, 43.5],
  [40.0, 63.5],
];

export default function AddressMapModal({
  open,
  address,
  onClose,
}: AddressMapModalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!open || !address.trim() || !containerRef.current) return;

    let cancelled = false;
    let map: import("leaflet").Map | null = null;
    setNotFound(false);

    const init = async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      map = L.map(containerRef.current, {
        maxBounds: IRAN_BOUNDS,
        maxBoundsViscosity: 1,
      });

      const minZoom = map.getBoundsZoom(IRAN_BOUNDS, false);
      map.setMinZoom(minZoom);
      map.setMaxZoom(18);
      map.fitBounds(IRAN_BOUNDS);

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
        bounds: IRAN_BOUNDS,
        noWrap: true,
        minZoom,
        maxZoom: 18,
      }).addTo(map);

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ir&accept-language=fa&q=${encodeURIComponent(
            address
          )}`
        );
        const data = await res.json();
        if (cancelled || !map) return;

        if (Array.isArray(data) && data[0]) {
          const lat = Number(data[0].lat);
          const lon = Number(data[0].lon);
          const icon = L.divIcon({
            className: "",
            html: '<div class="size-4 rounded-full border-2 border-white bg-[#0b6e75] shadow-lg"></div>',
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          });
          L.marker([lat, lon], { icon }).addTo(map);
          map.setView([lat, lon], 15);
        } else {
          setNotFound(true);
        }
      } catch {
        if (!cancelled) setNotFound(true);
      }
    };

    init();

    return () => {
      cancelled = true;
      if (map) map.remove();
    };
  }, [open, address]);

  if (!open || !address.trim()) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 p-4">
          <h2 className="font-bold text-slate-900">موقعیت مطب روی نقشه</h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-xl text-slate-500 hover:bg-slate-100"
          >
            ×
          </button>
        </div>

        <div className="p-4">
          <p className="mb-3 text-sm text-slate-600">{address}</p>

          <div
            ref={containerRef}
            dir="ltr"
            className="isolate h-[400px] w-full overflow-hidden rounded-xl bg-slate-100"
          />

          {notFound && (
            <p className="mt-3 text-xs text-slate-500">
              موقعیت دقیق این آدرس روی نقشه پیدا نشد.
            </p>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-200 p-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#0b6e75] px-6 py-3 text-sm font-bold text-white hover:bg-[#095a60]"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}