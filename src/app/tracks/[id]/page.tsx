import { TopBar } from "@/components/TopBar";
import { CardHeader, StatusPill } from "@/components/ui/Card";
import { TRACKS, trackById } from "@/data/tracks";
import { PROJECTS } from "@/data/projects";
import { INITIATIVES } from "@/data/initiatives";
import { ENTITIES } from "@/data/entities";
import { ACHIEVEMENTS } from "@/data/achievements";
import { INDICATORS } from "@/data/indicators";
import { fmt } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectTable } from "@/components/ProjectTable";
import type { TrackId } from "@/lib/types";

export function generateStaticParams() {
  return TRACKS.map((t) => ({ id: t.id }));
}

export default function TrackPage({ params }: { params: { id: string } }) {
  const t = trackById(params.id);
  if (!t) return notFound();
  const tid = t.id as TrackId;
  const projects = PROJECTS.filter((p) => p.trackIds.includes(tid));
  const initiatives = INITIATIVES.filter((i) => i.trackIds.includes(tid));
  const entities = ENTITIES.filter((e) => e.trackIds.includes(tid));
  const achievements = ACHIEVEMENTS.filter((a) => a.trackIds.includes(tid));
  const indicators = INDICATORS.filter((i) => i.trackId === tid);
  const avgProgress = projects.length > 0 ? projects.reduce((a, p) => a + p.actualProgress, 0) / projects.length : 0;
  const budget = projects.reduce((a, p) => a + (p.budgetApproved ?? 0), 0);

  return (
    <>
      <TopBar titleAr={t.nameAr} subtitleAr={t.nameEn} />
      <div className="p-6 space-y-5">
        <div className="card p-5" style={{ borderTop: `4px solid ${t.color}` }}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Stat labelAr="المشاريع" value={fmt.num(projects.length)} />
            <Stat labelAr="المبادرات" value={fmt.num(initiatives.length)} />
            <Stat labelAr="الجهات" value={fmt.num(entities.length)} />
            <Stat labelAr="المنجزات" value={fmt.num(achievements.length)} />
            <Stat labelAr="متوسط الإنجاز" value={`${avgProgress.toFixed(1)}٪`} />
          </div>
          <div className="mt-3 text-[0.82rem] text-brand-muted">إجمالي الموازنة المعتمدة للمسار: <span className="text-brand-ink font-semibold">{fmt.money(budget)}</span></div>
        </div>

        {indicators.length > 0 && (
          <div className="card p-5">
            <CardHeader titleAr="مؤشرات الأداء" />
            <ul className="divide-y divide-brand-border">
              {indicators.map((ind) => {
                const pct = ind.target ? Math.min(100, Math.max(0, ((ind.actual ?? 0) / ind.target) * 100)) : 0;
                return (
                  <li key={ind.id} className="py-3 flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-brand-ink text-[0.9rem]">{ind.nameAr}</div>
                      <div className="text-[0.72rem] text-brand-muted">{ind.period} • {ind.source}</div>
                    </div>
                    <div className="text-left shrink-0">
                      <div className="nums text-[0.95rem] font-bold text-brand-ink">{ind.actual ?? "—"} <span className="text-brand-muted text-[0.74rem]">/ {ind.target ?? "—"} {ind.unit}</span></div>
                      <div className="h-1.5 w-28 rounded-full bg-brand-ivory overflow-hidden mt-1">
                        <div className="h-full" style={{ width: `${pct}%`, background: t.color }} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="card p-5">
          <CardHeader titleAr="مشاريع المسار" />
          <ProjectTable showFilters={false} initialTrack={tid} />
        </div>
      </div>
    </>
  );
}

function Stat({ labelAr, value }: { labelAr: string; value: string }) {
  return (
    <div>
      <div className="text-[0.74rem] text-brand-muted">{labelAr}</div>
      <div className="text-[1.6rem] font-extrabold text-brand-ink nums">{value}</div>
    </div>
  );
}
