"use client";
import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip, Popup, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { geoDistribution, statusColor, statusLabel } from "@/lib/selectors";
import { TRACKS, trackById } from "@/data/tracks";
import Link from "next/link";
import type { TrackId } from "@/lib/types";

const KHARJ_CENTER: [number, number] = [24.1557, 47.3118];

export function MapView({ height = 480 }: { height?: number }) {
  const [filterTrack, setFilterTrack] = useState<TrackId | "all">("all");
  const [mode, setMode] = useState<"status" | "track">("status");

  const points = useMemo(() => {
    const all = geoDistribution();
    return filterTrack === "all" ? all : all.filter((p) => p.trackId === filterTrack);
  }, [filterTrack]);

  // Leaflet needs client window; useEffect guards hydration.
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  if (!ready) return <div className="h-full w-full bg-brand-ivory" style={{ height }} />;

  return (
    <div className="relative">
      <div className="absolute top-3 right-3 z-[500] flex flex-wrap gap-2">
        <div className="flex rounded-lg border border-brand-border bg-white shadow-soft overflow-hidden text-[0.78rem]">
          <button onClick={() => setMode("status")} className={"px-3 py-1.5 " + (mode === "status" ? "bg-brand-green-900 text-white" : "text-brand-ink")}>تلوين بالحالة</button>
          <button onClick={() => setMode("track")} className={"px-3 py-1.5 " + (mode === "track" ? "bg-brand-green-900 text-white" : "text-brand-ink")}>تلوين بالمسار</button>
        </div>
        <select
          value={filterTrack}
          onChange={(e) => setFilterTrack(e.target.value as any)}
          className="rounded-lg border border-brand-border bg-white px-2 py-1.5 text-[0.82rem] shadow-soft"
        >
          <option value="all">كل المسارات</option>
          {TRACKS.map((t) => <option key={t.id} value={t.id}>{t.nameAr}</option>)}
        </select>
      </div>
      <div className="absolute bottom-3 right-3 z-[500] rounded-lg border border-brand-border bg-white/95 px-3 py-2 shadow-soft text-[0.72rem] max-w-[220px]">
        <div className="font-semibold text-brand-ink mb-1">المفتاح</div>
        {mode === "status" ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            {(["active","delayed","at_risk","completed"] as const).map((s) => (
              <div key={s} className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: statusColor(s) }} />
                <span className="text-brand-muted">{statusLabel(s)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {TRACKS.map((t) => (
              <div key={t.id} className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: t.color }} />
                <span className="text-brand-muted truncate">{t.nameAr}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <MapContainer
        center={KHARJ_CENTER}
        zoom={12}
        style={{ height, width: "100%" }}
        zoomControl={false}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="topleft" />
        {points.map((p) => {
          const color = mode === "status" ? statusColor(p.status) : (trackById(p.trackId)?.color ?? "#086348");
          return (
            <CircleMarker
              key={p.id}
              center={[p.lat, p.lng]}
              radius={8 + Math.min(10, p.progress / 12)}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.65, weight: 2 }}
            >
              <Tooltip direction="top" opacity={0.95}>
                <div className="font-semibold text-brand-ink">{p.nameAr}</div>
                <div className="text-[0.7rem] text-brand-muted">{p.areaAr} • {p.progress}٪</div>
              </Tooltip>
              <Popup>
                <div className="text-right">
                  <div className="font-bold text-brand-ink mb-1">{p.nameAr}</div>
                  <div className="text-[0.75rem] text-brand-muted">{p.areaAr}</div>
                  <div className="text-[0.75rem] mt-1">الحالة: {statusLabel(p.status)}</div>
                  <div className="text-[0.75rem]">الإنجاز: {p.progress}٪</div>
                  <Link href={`/projects/${p.id}`} className="inline-block mt-2 text-brand-green-800 font-semibold text-[0.78rem]">
                    عرض التفاصيل ←
                  </Link>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
