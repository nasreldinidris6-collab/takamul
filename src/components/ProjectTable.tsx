"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PROJECTS } from "@/data/projects";
import { TRACKS } from "@/data/tracks";
import { ENTITIES } from "@/data/entities";
import { statusLabel, statusColor, phaseLabel } from "@/lib/selectors";
import { fmt } from "@/lib/utils";
import { StatusPill } from "./ui/Card";
import type { ProjectStatus, TrackId } from "@/lib/types";

interface Props {
  initialStatus?: ProjectStatus | "all";
  initialTrack?: TrackId | "all";
  limit?: number;
  compact?: boolean;
  showFilters?: boolean;
}

export function ProjectTable({ initialStatus = "all", initialTrack = "all", limit, compact, showFilters = true }: Props) {
  const [status, setStatus] = useState<ProjectStatus | "all">(initialStatus);
  const [track, setTrack] = useState<TrackId | "all">(initialTrack);
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    let list = PROJECTS.slice();
    if (status !== "all") list = list.filter((p) => p.status === status);
    if (track !== "all") list = list.filter((p) => p.trackIds.includes(track));
    if (q.trim()) list = list.filter((p) => p.nameAr.includes(q.trim()) || p.code.includes(q.trim()));
    list.sort((a, b) => {
      const prio = { strategic: 0, high: 1, normal: 2 } as const;
      return prio[a.priority] - prio[b.priority];
    });
    if (limit) list = list.slice(0, limit);
    return list;
  }, [status, track, q, limit]);

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="بحث باسم المشروع أو الرمز…"
            className="rounded-lg border border-brand-border bg-white px-3 py-1.5 text-[0.85rem] w-56 outline-none focus:border-brand-green-700"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="rounded-lg border border-brand-border bg-white px-2 py-1.5 text-[0.85rem]"
          >
            <option value="all">كل الحالات</option>
            {(["active","delayed","at_risk","planned","completed","on_hold"] as ProjectStatus[]).map((s) => (
              <option key={s} value={s}>{statusLabel(s)}</option>
            ))}
          </select>
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as any)}
            className="rounded-lg border border-brand-border bg-white px-2 py-1.5 text-[0.85rem]"
          >
            <option value="all">كل المسارات</option>
            {TRACKS.map((t) => <option key={t.id} value={t.id}>{t.nameAr}</option>)}
          </select>
          <span className="mr-auto text-[0.78rem] text-brand-muted">{rows.length} مشروع</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-brand-border bg-white">
        <table className="min-w-full text-[0.85rem]">
          <thead className="bg-brand-ivory text-brand-muted text-[0.72rem] uppercase tracking-wide">
            <tr>
              <th className="text-right px-4 py-3 font-semibold">المشروع</th>
              {!compact && <th className="text-right px-4 py-3 font-semibold">الجهة القائدة</th>}
              <th className="text-right px-4 py-3 font-semibold">الحالة</th>
              <th className="text-right px-4 py-3 font-semibold">المرحلة</th>
              <th className="text-right px-4 py-3 font-semibold">الإنجاز</th>
              {!compact && <th className="text-right px-4 py-3 font-semibold">الموازنة</th>}
              {!compact && <th className="text-right px-4 py-3 font-semibold">التسليم</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const entity = ENTITIES.find((e) => e.id === p.leadEntityId);
              const variance = p.actualProgress - p.plannedProgress;
              const tone: any =
                p.status === "completed" ? "ok" :
                p.status === "active" ? "ok" :
                p.status === "delayed" ? "warn" :
                p.status === "at_risk" ? "risk" :
                p.status === "on_hold" ? "neutral" : "neutral";
              return (
                <tr key={p.id} className="border-t border-brand-border hover:bg-brand-ivory/50">
                  <td className="px-4 py-3">
                    <Link href={`/projects/${p.id}`} className="block group">
                      <div className="font-semibold text-brand-ink group-hover:text-brand-green-800">{p.nameAr}</div>
                      <div className="text-[0.7rem] text-brand-muted nums">{p.code}</div>
                    </Link>
                  </td>
                  {!compact && <td className="px-4 py-3 text-brand-ink text-[0.8rem]">{entity?.nameAr ?? "—"}</td>}
                  <td className="px-4 py-3"><StatusPill tone={tone}>{statusLabel(p.status)}</StatusPill></td>
                  <td className="px-4 py-3 text-[0.78rem] text-brand-muted">{phaseLabel(p.phase)}</td>
                  <td className="px-4 py-3">
                    <ProgressBar planned={p.plannedProgress} actual={p.actualProgress} />
                    <div className="mt-1 flex items-center gap-2 text-[0.7rem]">
                      <span className="nums font-semibold" style={{ color: statusColor(p.status) }}>{p.actualProgress}٪</span>
                      <span className="text-brand-muted nums">من {p.plannedProgress}٪ مخطط</span>
                      {variance !== 0 && (
                        <span className={"nums " + (variance >= 0 ? "text-status-ok" : "text-status-risk")}>
                          {variance > 0 ? "+" : ""}{variance}
                        </span>
                      )}
                    </div>
                  </td>
                  {!compact && (
                    <td className="px-4 py-3 text-[0.78rem]">
                      <div className="text-brand-ink font-medium">{fmt.money(p.budgetApproved)}</div>
                      <div className="text-brand-muted text-[0.7rem]">صرف: {fmt.money(p.budgetSpent)}</div>
                    </td>
                  )}
                  {!compact && (
                    <td className="px-4 py-3 text-[0.78rem] text-brand-ink">{fmt.date(p.plannedEndDate)}</td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProgressBar({ planned, actual }: { planned: number; actual: number }) {
  return (
    <div className="relative h-2 w-40 rounded-full bg-brand-ivory overflow-hidden">
      <div className="absolute inset-y-0 right-0 bg-brand-green-800" style={{ width: `${actual}%` }} />
      <div className="absolute top-0 bottom-0 right-0 border-l-2 border-brand-gold-600" style={{ right: `${planned}%` }} />
    </div>
  );
}
