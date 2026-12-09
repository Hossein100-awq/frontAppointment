
"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

type AddressMapModalProps = {
  open: boolean;
  address: string;
  onClose: () => void;
};

type MapStatus = "idle" | "loading" | "ready" | "not-found" | "error";

const IRAN_BOUNDS: [[number, number], [number, number]] = [
  [24.5, 43.5],
  [40.0, 63.5],
];

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "map" | "location" | "x" | "info" | "refresh" | "check" | "navigation";
  className?: string;
}) {
  const props = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "map":
      return (
        <svg {...props}>
          <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <path d="M9 3v15m6-12v15" />
        </svg>
      );

    case "location":
      return (
        <svg {...props}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    case "x":
      return (
        <svg {...props}>
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      );

    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );

    case "refresh":
      return (
        <svg {...props}>
          <path d="M20 7v5h-5M4 17v-5h5" />
          <path d="M5.6 9a7 7 0 0 1 12-2L20 12M4 12l2.4 5a7 7 0 0 0 12-2" />
        </svg>
      );

    case "check":
      return (
        <svg {...props}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "navigation":
      return (
        <svg {...props}>
          <polygon points="3 11 22 2 13 21 11 13 3 11" />
          <path d="m11 13 11-11" />
        </svg>
      );

    default:
      return null;
  }
}

export default function AddressMapModal({
  open,
  address,
  onClose,
}: AddressMapModalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [mapStatus, setMapStatus] = useState<MapStatus>("idle");

  // Handle map initialization and geocoding
  useEffect(() => {
    if (!open || !address.trim() || !containerRef.current) return;

    let cancelled = false;
    let map: import("leaflet").Map | null = null;

    setMapStatus("loading");

    const initMap = async () => {
      try {
        const L = (await import("leaflet")).default;

        if (cancelled || !containerRef.current) return;

        map = L.map(containerRef.current, {
          maxBounds: IRAN_BOUNDS,
          maxBoundsViscosity: 1,
          zoomControl: true,
          scrollWheelZoom: true,
        });

        const minZoom = map.getBoundsZoom(IRAN_BOUNDS, false);

        map.setMinZoom(minZoom);
        map.setMaxZoom(18);
        map.fitBounds(IRAN_BOUNDS);

        L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: "&copy; OpenStreetMap contributors",
            bounds: IRAN_BOUNDS,
            noWrap: true,
            minZoom,
            maxZoom: 18,
          }
        ).addTo(map);

        window.requestAnimationFrame(() => {
          if (!cancelled && map) {
            map.invalidateSize();
          }
        });

        const params = new URLSearchParams({
          format: "json",
          limit: "1",
          countrycodes: "ir",
          "accept-language": "fa",
          q: address,
        });

        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Map location request failed");
        }

        const data = (await response.json()) as Array<{
          lat: string;
          lon: string;
        }>;

        if (cancelled || !map) return;

        if (Array.isArray(data) && data.length > 0) {
          const lat = Number(data[0].lat);
          const lon = Number(data[0].lon);

          const validCoordinates =
            Number.isFinite(lat) &&
            Number.isFinite(lon) &&
            lat >= IRAN_BOUNDS[0][0] &&
            lat <= IRAN_BOUNDS[1][0] &&
            lon >= IRAN_BOUNDS[0][1] &&
            lon <= IRAN_BOUNDS[1][1];

          if (!validCoordinates) {
            setMapStatus("not-found");
            return;
          }

          const markerIcon = L.divIcon({
            className: "",
            html: `
              <div style="
                width: 42px;
                height: 42px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: rgba(99, 102, 241, 0.18);
                border: 1px solid rgba(99, 102, 241, 0.2);
              ">
                <div style="
                  width: 18px;
                  height: 18px;
                  border: 3px solid white;
                  border-radius: 50%;
                  background: #4f46e5;
                  box-shadow: 0 3px 12px rgba(49, 46, 129, 0.4);
                "></div>
              </div>
            `,
            iconSize: [42, 42],
            iconAnchor: [21, 21],
          });

          L.marker([lat, lon], {
            icon: markerIcon,
          }).addTo(map);

          map.setView([lat, lon], 16);

          setMapStatus("ready");
        } else {
          setMapStatus("not-found");
        }
      } catch {
        if (!cancelled) {
          setMapStatus("error");
        }
      }
    };

    initMap();

    return () => {
      cancelled = true;

      if (map) {
        map.remove();
        map = null;
      }
    };
  }, [open, address]);

  // Close modal with Escape and prevent background scrolling
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || !address.trim()) return null;

  return (
    <div
      className="map-overlay fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="map-modal-title"
        className="map-modal relative flex max-h-[92vh] w-full max-w-[760px] flex-col overflow-hidden rounded-[26px] border border-white/50 bg-white shadow-2xl shadow-slate-950/20 sm:rounded-[30px]"
      >
        {/* Header */}
        <header className="relative overflow-hidden bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-5 text-white sm:px-7 sm:py-6">
          <div className="pointer-events-none absolute -left-10 -top-20 h-48 w-48 rounded-full border-[25px] border-white/[0.05]" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100 shadow-inner">
                <Icon name="map" className="h-6 w-6" />
              </div>

              <div className="min-w-0">
                <h2
                  id="map-modal-title"
                  className="text-base font-black sm:text-lg"
                >
                  موقعیت مجموعه روی نقشه
                </h2>

                <p className="mt-1 text-[11px] leading-5 text-slate-200/75 sm:text-xs">
                  مشاهده موقعیت مکانی و بررسی محدوده آدرس
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پنجره نقشه"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/20"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Address Information */}
        <div className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-7">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Icon name="location" className="h-4 w-4" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold text-slate-400">
              آدرس ثبت‌شده
            </p>

            <p className="mt-1.5 break-words text-xs font-bold leading-6 text-slate-700 sm:text-sm">
              {address}
            </p>
          </div>

          {mapStatus === "ready" && (
            <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700 sm:inline-flex">
              <Icon name="check" className="h-3 w-3" />
              موقعیت پیدا شد
            </span>
          )}
        </div>

        {/* Map */}
        <div className="relative bg-slate-100 p-3 sm:p-5">
          <div
            ref={containerRef}
            dir="ltr"
            className="isolate h-[300px] w-full overflow-hidden rounded-2xl bg-slate-200 sm:h-[390px] sm:rounded-[22px]"
          />

          {/* Loading State */}
          {mapStatus === "loading" && (
            <div className="absolute inset-3 z-[500] flex items-center justify-center rounded-2xl bg-slate-900/35 backdrop-blur-[2px] sm:inset-5 sm:rounded-[22px]">
              <div className="flex flex-col items-center rounded-2xl border border-white/40 bg-white/95 px-7 py-5 shadow-xl">
                <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-indigo-100 border-t-indigo-600" />

                <p className="mt-3 text-xs font-extrabold text-slate-800">
                  در حال جست‌وجوی موقعیت...
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  لطفاً کمی صبر کنید
                </p>
              </div>
            </div>
          )}

          {/* Not Found State */}
          {mapStatus === "not-found" && (
            <div className="absolute bottom-7 right-7 left-7 z-[500] flex items-start gap-3 rounded-2xl border border-amber-100 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:bottom-9 sm:right-9 sm:left-9">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Icon name="info" className="h-5 w-5" />
              </span>

              <div>
                <p className="text-xs font-extrabold text-slate-800">
                  موقعیت دقیق پیدا نشد
                </p>

                <p className="mt-1 text-[10px] leading-5 text-slate-500">
                  آدرس واردشده را بررسی کنید. ممکن است آدرس برای نمایش
                  دقیق روی نقشه کافی نباشد.
                </p>
              </div>
            </div>
          )}

          {/* Error State */}
          {mapStatus === "error" && (
            <div className="absolute inset-3 z-[500] flex items-center justify-center rounded-2xl bg-slate-900/20 p-5 sm:inset-5 sm:rounded-[22px]">
              <div className="w-full max-w-[300px] rounded-2xl border border-white/50 bg-white/95 p-5 text-center shadow-xl">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Icon name="info" className="h-5 w-5" />
                </span>

                <p className="mt-3 text-sm font-extrabold text-slate-800">
                  دریافت موقعیت ناموفق بود
                </p>

                <p className="mt-2 text-[11px] leading-6 text-slate-400">
                  ارتباط با سرویس نقشه برقرار نشد. اتصال اینترنت خود را
                  بررسی و دوباره تلاش کنید.
                </p>

                <button
                  type="button"
                  onClick={() => setMapStatus("loading")}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                >
                  <Icon name="refresh" className="h-3.5 w-3.5" />
                  تلاش مجدد
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="flex flex-col gap-3 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            <Icon name="map" className="h-4 w-4 text-indigo-500" />
            نقشه با استفاده از OpenStreetMap
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 px-7 text-xs font-extrabold text-white shadow-md shadow-indigo-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
          >
            بستن نقشه
            <Icon name="check" className="h-4 w-4" />
          </button>
        </footer>
      </div>

      {/* Modal Animations */}
      <style jsx>{`
        @keyframes overlay-enter {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes modal-enter {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .map-overlay {
          animation: overlay-enter 0.2s ease both;
        }

        .map-modal {
          animation: modal-enter 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .map-overlay,
          .map-modal {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
